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
import { useSelector } from "react-redux";
import useSWR, { SWRResponse } from "swr";
import { getConnectionDetails, getConnections } from "../api/connections";
import { FederatedAuthenticatorConstants } from "../constants/federated-authenticator-constants";
import {
    ConnectionInterface,
    ConnectionListResponseInterface,
    ConnectionTabTypes,
    StrictConnectionInterface
} from "../models/connection";

/**
 * Result of {@link useConnectionsForGroupMapping}.
 */
interface UseConnectionsForGroupMappingInterface {
    /**
     * Connections whose groups can be mapped to roles.
     */
    data: ConnectionInterface[];
    /**
     * Whether the connections are being checked.
     */
    isLoading: boolean;
}

/**
 * Whether a connection can hold groups, by the same rule that shows the Groups tab on its edit page.
 *
 * @param connection - Connection details.
 * @returns True if the connection's groups can be mapped to roles.
 */
const isGroupMappingSupported = (connection: ConnectionInterface): boolean => {
    if (connection?.federatedAuthenticators?.defaultAuthenticatorId
        === FederatedAuthenticatorConstants.AUTHENTICATOR_IDS.ORGANIZATION_ENTERPRISE_AUTHENTICATOR_ID) {
        return false;
    }

    return identityProviderConfig.editIdentityProvider
        .isTabEnabledForIdP(connection?.templateId, ConnectionTabTypes.IDENTITY_PROVIDER_GROUPS) !== false;
};

/**
 * Reads a connection by name. Returns null when it can't be read, so one failure doesn't hide the others.
 *
 * @param name - Connection name.
 * @returns Connection details, or null.
 */
const getConnectionByName = async (name: string): Promise<ConnectionInterface> => {
    try {
        const list: ConnectionListResponseInterface = await getConnections(1, 0, `name eq ${name}`);
        const listItem: StrictConnectionInterface = list?.identityProviders?.find(
            (item: StrictConnectionInterface) => item?.name === name);

        return listItem?.id ? await getConnectionDetails(listItem.id) : null;
    } catch {
        return null;
    }
};

/**
 * Finds which of the named connections can hold groups that map to roles. Social connections such as Google can't,
 * and neither can an organization's own enterprise login.
 *
 * @param connectionNames - Names of the connections to check. Nothing is fetched while it is empty.
 * @returns Connections that support group mapping.
 */
const useConnectionsForGroupMapping = (connectionNames: string[]): UseConnectionsForGroupMappingInterface => {
    const groupsFeatureConfig: FeatureAccessConfigInterface = useSelector(
        (state: AppState) => state?.config?.ui?.features?.identityProviderGroups);

    const names: string[] = [ ...new Set(connectionNames ?? []) ].sort();
    const shouldFetch: boolean = !!groupsFeatureConfig?.enabled && names.length > 0;

    const { data, isLoading }: SWRResponse<ConnectionInterface[]> = useSWR<ConnectionInterface[]>(
        shouldFetch ? [ "connections-for-group-mapping", ...names ] : null,
        async (): Promise<ConnectionInterface[]> => {
            const connections: ConnectionInterface[] = await Promise.all(names.map(getConnectionByName));

            return connections.filter(
                (connection: ConnectionInterface) => connection && isGroupMappingSupported(connection));
        },
        { revalidateOnFocus: false }
    );

    return {
        data: shouldFetch ? data ?? [] : [],
        isLoading: shouldFetch && !!isLoading
    };
};

export default useConnectionsForGroupMapping;
