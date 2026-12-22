/**
 * Copyright (c) 2026, WSO2 LLC. (https://www.wso2.com).
 *
 * WSO2 LLC. licenses this file to you under the Apache License,
 * Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied. See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import { MutableRefObject, useCallback, useEffect, useRef } from "react";
import { getUsersList } from "../api/users";
import { UserManagementConstants } from "../constants/user-management-constants";
import { UserListInterface } from "../models/user";

/**
 * Options of the `useUsernameExistenceCheck` hook.
 */
export interface UsernameExistenceCheckOptionsInterface {
    /**
     * User store to check the username in.
     */
    userStore: string;
    /**
     * Called with `true` when a check is scheduled and with `false` when the latest check finishes or is cancelled.
     */
    setLoading: (isLoading: boolean) => void;
    /**
     * Error message to return when a user with the username already exists.
     */
    userExistsErrorMessage: string;
    /**
     * Error message to return when the username has characters that the user store cannot handle.
     */
    invalidCharactersErrorMessage: string;
}

/**
 * Return type of the `useUsernameExistenceCheck` hook.
 */
export interface UseUsernameExistenceCheckInterface {
    /**
     * Checks whether a user with the given username already exists, once the user stops typing.
     */
    checkUsernameExistence: (username: string) => Promise<string>;
    /**
     * Cancels the current check, whether it is still waiting for the user to stop typing or already running.
     */
    cancelPendingUsernameExistenceCheck: () => void;
}

/**
 * Hook to check whether a username is already taken while the user is typing it.
 *
 * The check is sent only after the user stops typing for
 * `UserManagementConstants.USERNAME_EXISTENCE_CHECK_DEBOUNCE_TIMEOUT` milliseconds, so a request is not sent on
 * every keystroke. The loading state stays on from the first scheduled check until the latest check finishes,
 * so it does not toggle on every keystroke and stays on until the username is checked.
 *
 * @param options - Hook options.
 * @returns Functions to run and cancel the username existence check.
 */
const useUsernameExistenceCheck = (
    options: UsernameExistenceCheckOptionsInterface
): UseUsernameExistenceCheckInterface => {
    const {
        userStore,
        setLoading,
        userExistsErrorMessage,
        invalidCharactersErrorMessage
    } = options;

    const timeoutRef: MutableRefObject<ReturnType<typeof setTimeout>> =
        useRef<ReturnType<typeof setTimeout>>(null);
    const pendingCheckRef: MutableRefObject<(errorMessage: string) => void> =
        useRef<(errorMessage: string) => void>(null);
    const latestCheckIdRef: MutableRefObject<number> = useRef<number>(0);
    const isCheckActiveRef: MutableRefObject<boolean> = useRef<boolean>(false);

    /**
     * Cancel a check that has not started yet when the component unmounts.
     */
    useEffect(() => {
        return () => {
            clearTimeout(timeoutRef.current);
        };
    }, []);

    /**
     * Drops the current check so that its result and loading state are no longer used.
     */
    const dropCurrentCheck: () => void = useCallback((): void => {
        clearTimeout(timeoutRef.current);
        // A request that is already running is ignored when it finishes.
        latestCheckIdRef.current++;
        // Settle the replaced check without an error. Form validation only uses the result of the latest check.
        pendingCheckRef.current?.(undefined);
        pendingCheckRef.current = null;
    }, []);

    const cancelPendingUsernameExistenceCheck: () => void = useCallback((): void => {
        dropCurrentCheck();

        if (isCheckActiveRef.current) {
            isCheckActiveRef.current = false;
            setLoading(false);
        }
    }, [ dropCurrentCheck, setLoading ]);

    const checkUsernameExistence: (username: string) => Promise<string> = useCallback(
        (username: string): Promise<string> => {
            dropCurrentCheck();

            const checkId: number = latestCheckIdRef.current;

            // Set on every check, so the loading state is restored if anything else turned it off meanwhile.
            isCheckActiveRef.current = true;
            setLoading(true);

            return new Promise((resolve: (errorMessage: string) => void) => {
                pendingCheckRef.current = resolve;

                timeoutRef.current = setTimeout(async (): Promise<void> => {
                    pendingCheckRef.current = null;

                    try {
                        const usersList: UserListInterface = await getUsersList(
                            null, null, "userName eq " + username, null, userStore);

                        resolve(usersList?.totalResults > 0 ? userExistsErrorMessage : undefined);
                    } catch (error) {
                        // Some non ascii characters are not accepted by DBs
                        // with certain charsets.
                        // Hence, the API sends a `500` status code.
                        // see below issue for more context.
                        // https://github.com/wso2/product-is/issues/10190#issuecomment-719760318
                        resolve(error?.response?.status === 500 ? invalidCharactersErrorMessage : undefined);
                    } finally {
                        // A check that was replaced or cancelled must not clear the loading state of a newer one.
                        if (checkId === latestCheckIdRef.current) {
                            isCheckActiveRef.current = false;
                            setLoading(false);
                        }
                    }
                }, UserManagementConstants.USERNAME_EXISTENCE_CHECK_DEBOUNCE_TIMEOUT);
            });
        },
        [ dropCurrentCheck, userStore, setLoading, userExistsErrorMessage, invalidCharactersErrorMessage ]
    );

    return {
        cancelPendingUsernameExistenceCheck,
        checkUsernameExistence
    };
};

export default useUsernameExistenceCheck;
