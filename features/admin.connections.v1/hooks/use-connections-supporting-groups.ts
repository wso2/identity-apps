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

import { AppState } from "@wso2is/admin.core.v1/store";
import { identityProviderConfig } from "@wso2is/admin.extensions.v1";
import { FeatureAccessConfigInterface } from "@wso2is/core/models";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getConnectionDetails } from "../api/connections";
import { ConnectionTabTypes } from "../models/connection";

/**
 * Finds which of the given connections can hold groups, by the same rule that shows the Groups tab on the
 * connection's edit page. The connection list does not carry the template, so each connection's details are
 * read once.
 *
 * @param connectionIds - IDs of the connections to check.
 * @returns IDs of the connections that support groups, and whether the check is still running.
 */
export const useConnectionsSupportingGroups = (
    connectionIds: string[]
): { connectionIdsSupportingGroups: Set<string>; isLoading: boolean } => {

    const groupsFeatureConfig: FeatureAccessConfigInterface = useSelector(
        (state: AppState) => state?.config?.ui?.features?.identityProviderGroups);

    const [ connectionIdsSupportingGroups, setConnectionIdsSupportingGroups ] = useState<Set<string>>(new Set());
    const [ isLoading, setIsLoading ] = useState<boolean>(false);

    const isGroupsFeatureEnabled: boolean = !!groupsFeatureConfig?.enabled;
    const connectionIdsKey: string = [ ...(connectionIds ?? []) ].sort().join(",");

    useEffect(() => {
        const ids: string[] = connectionIdsKey ? connectionIdsKey.split(",") : [];

        if (!isGroupsFeatureEnabled || ids.length === 0) {
            setConnectionIdsSupportingGroups(new Set());
            setIsLoading(false);

            return;
        }

        let isCancelled: boolean = false;

        setIsLoading(true);

        Promise.allSettled(ids.map((id: string) => getConnectionDetails(id)))
            .then((results: PromiseSettledResult<{ templateId?: string }>[]) => {
                if (isCancelled) {
                    return;
                }

                const supported: Set<string> = new Set<string>();

                results.forEach((result: PromiseSettledResult<{ templateId?: string }>, index: number) => {
                    if (result.status !== "fulfilled") {
                        return;
                    }

                    const isGroupsTabEnabled: boolean | undefined = identityProviderConfig
                        .editIdentityProvider
                        .isTabEnabledForIdP(result.value?.templateId, ConnectionTabTypes.IDENTITY_PROVIDER_GROUPS);

                    if (isGroupsTabEnabled !== false) {
                        supported.add(ids[index]);
                    }
                });

                setConnectionIdsSupportingGroups(supported);
                setIsLoading(false);
            });

        return () => {
            isCancelled = true;
        };
    }, [ connectionIdsKey, isGroupsFeatureEnabled ]);

    return { connectionIdsSupportingGroups, isLoading };
};
