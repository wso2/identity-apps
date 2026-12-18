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

import { RenderHookResult, renderHook } from "@testing-library/react";
import { Mock, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getUsersList } from "../../api/users";
import { UserManagementConstants } from "../../constants/user-management-constants";
import useUsernameExistenceCheck, {
    UseUsernameExistenceCheckInterface,
    UsernameExistenceCheckOptionsInterface
} from "../use-username-existence-check";

vi.mock("../../api/users", (): { getUsersList: Mock } => ({
    getUsersList: vi.fn()
}));

const DEBOUNCE_TIMEOUT: number = UserManagementConstants.USERNAME_EXISTENCE_CHECK_DEBOUNCE_TIMEOUT;
const USER_EXISTS_ERROR: string = "user-exists";
const INVALID_CHARACTERS_ERROR: string = "invalid-characters";
const USER_STORE: string = "PRIMARY";

describe("useUsernameExistenceCheck", (): void => {
    const getUsersListMock: Mock = getUsersList as Mock;
    let setLoading: Mock;

    const renderUsernameExistenceCheck = (): RenderHookResult<UseUsernameExistenceCheckInterface,
        UsernameExistenceCheckOptionsInterface> => {
        return renderHook((options: UsernameExistenceCheckOptionsInterface): UseUsernameExistenceCheckInterface =>
            useUsernameExistenceCheck(options), {
            initialProps: {
                invalidCharactersErrorMessage: INVALID_CHARACTERS_ERROR,
                setLoading,
                userExistsErrorMessage: USER_EXISTS_ERROR,
                userStore: USER_STORE
            }
        });
    };

    beforeEach((): void => {
        vi.useFakeTimers();
        setLoading = vi.fn();
        getUsersListMock.mockReset();
        getUsersListMock.mockResolvedValue({ totalResults: 0 });
    });

    afterEach((): void => {
        vi.useRealTimers();
    });

    it("sends a single request for the last username once typing stops", async (): Promise<void> => {
        const { result } = renderUsernameExistenceCheck();

        const firstCheck: Promise<string> = result.current.checkUsernameExistence("j");
        const secondCheck: Promise<string> = result.current.checkUsernameExistence("jo");
        const lastCheck: Promise<string> = result.current.checkUsernameExistence("john");

        // Checks replaced by a newer one are settled without an error.
        await expect(firstCheck).resolves.toBeUndefined();
        await expect(secondCheck).resolves.toBeUndefined();

        await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT - 1);
        expect(getUsersListMock).not.toHaveBeenCalled();
        // The loading state is not turned off between keystrokes.
        expect(setLoading).not.toHaveBeenCalledWith(false);

        await vi.advanceTimersByTimeAsync(1);

        await expect(lastCheck).resolves.toBeUndefined();
        expect(getUsersListMock).toHaveBeenCalledTimes(1);
        expect(getUsersListMock).toHaveBeenCalledWith(null, null, "userName eq john", null, USER_STORE);
        expect(setLoading).toHaveBeenCalledTimes(4);
        expect(setLoading).toHaveBeenLastCalledWith(false);
    });

    it("keeps the loading state on until the latest check finishes", async (): Promise<void> => {
        let resolveRequest: (value: { totalResults: number }) => void;

        getUsersListMock.mockReturnValue(new Promise((resolve: (value: { totalResults: number }) => void) => {
            resolveRequest = resolve;
        }));

        const { result } = renderUsernameExistenceCheck();
        const check: Promise<string> = result.current.checkUsernameExistence("john");

        expect(setLoading.mock.calls).toEqual([ [ true ] ]);

        await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT);
        expect(getUsersListMock).toHaveBeenCalledTimes(1);
        expect(setLoading.mock.calls).toEqual([ [ true ] ]);

        resolveRequest({ totalResults: 0 });
        await check;

        expect(setLoading.mock.calls).toEqual([ [ true ], [ false ] ]);
    });

    it("returns the user exists error when the username is taken", async (): Promise<void> => {
        getUsersListMock.mockResolvedValue({ totalResults: 1 });

        const { result } = renderUsernameExistenceCheck();
        const check: Promise<string> = result.current.checkUsernameExistence("john");

        await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT);

        await expect(check).resolves.toBe(USER_EXISTS_ERROR);
        expect(setLoading).toHaveBeenLastCalledWith(false);
    });

    it("returns the invalid characters error when the request fails with a 500", async (): Promise<void> => {
        getUsersListMock.mockRejectedValue({ response: { status: 500 } });

        const { result } = renderUsernameExistenceCheck();
        const check: Promise<string> = result.current.checkUsernameExistence("jöhn");

        await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT);

        await expect(check).resolves.toBe(INVALID_CHARACTERS_ERROR);
        expect(setLoading).toHaveBeenLastCalledWith(false);
    });

    it("turns the loading state off when the request fails with any other error", async (): Promise<void> => {
        getUsersListMock.mockRejectedValue({ response: { status: 401 } });

        const { result } = renderUsernameExistenceCheck();
        const check: Promise<string> = result.current.checkUsernameExistence("john");

        await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT);

        await expect(check).resolves.toBeUndefined();
        expect(setLoading).toHaveBeenLastCalledWith(false);
    });

    it("does not send a request for a cancelled check and turns the loading state off", async (): Promise<void> => {
        const { result } = renderUsernameExistenceCheck();
        const check: Promise<string> = result.current.checkUsernameExistence("john");

        result.current.cancelPendingUsernameExistenceCheck();

        await expect(check).resolves.toBeUndefined();
        await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT);
        expect(getUsersListMock).not.toHaveBeenCalled();
        expect(setLoading.mock.calls).toEqual([ [ true ], [ false ] ]);
    });

    it("turns the loading state back on with each check, in case it was turned off elsewhere", (): void => {
        const { result } = renderUsernameExistenceCheck();

        result.current.checkUsernameExistence("j");
        result.current.checkUsernameExistence("jo");

        expect(setLoading.mock.calls).toEqual([ [ true ], [ true ] ]);
    });

    it("does not change the loading state when cancelling while no check is running", (): void => {
        const { result } = renderUsernameExistenceCheck();

        result.current.cancelPendingUsernameExistenceCheck();

        expect(setLoading).not.toHaveBeenCalled();
    });

    it("ignores a running request that was cancelled", async (): Promise<void> => {
        let resolveRequest: (value: { totalResults: number }) => void;

        getUsersListMock.mockReturnValue(new Promise((resolve: (value: { totalResults: number }) => void) => {
            resolveRequest = resolve;
        }));

        const { result } = renderUsernameExistenceCheck();
        const check: Promise<string> = result.current.checkUsernameExistence("john");

        await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT);
        result.current.cancelPendingUsernameExistenceCheck();
        expect(setLoading.mock.calls).toEqual([ [ true ], [ false ] ]);

        result.current.checkUsernameExistence("johnny");
        resolveRequest({ totalResults: 1 });
        await check;

        // The cancelled request must not turn off the loading state of the newer check.
        expect(setLoading.mock.calls).toEqual([ [ true ], [ false ], [ true ] ]);
    });

    it("keeps the loading state on when an older request finishes after a newer one started",
        async (): Promise<void> => {
            const resolvers: ((value: { totalResults: number }) => void)[] = [];

            getUsersListMock.mockImplementation((): Promise<{ totalResults: number }> =>
                new Promise((resolve: (value: { totalResults: number }) => void) => {
                    resolvers.push(resolve);
                }));

            const { result } = renderUsernameExistenceCheck();
            const olderCheck: Promise<string> = result.current.checkUsernameExistence("john");

            await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT);

            const newerCheck: Promise<string> = result.current.checkUsernameExistence("johnny");

            await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT);
            expect(getUsersListMock).toHaveBeenCalledTimes(2);

            resolvers[0]({ totalResults: 0 });
            await olderCheck;
            expect(setLoading.mock.calls).toEqual([ [ true ], [ true ] ]);

            resolvers[1]({ totalResults: 0 });
            await newerCheck;
            expect(setLoading.mock.calls).toEqual([ [ true ], [ true ], [ false ] ]);
        });

    it("does not send a request after the component unmounts", async (): Promise<void> => {
        const { result, unmount } = renderUsernameExistenceCheck();

        result.current.checkUsernameExistence("john");
        unmount();

        await vi.advanceTimersByTimeAsync(DEBOUNCE_TIMEOUT);
        expect(getUsersListMock).not.toHaveBeenCalled();
    });
});
