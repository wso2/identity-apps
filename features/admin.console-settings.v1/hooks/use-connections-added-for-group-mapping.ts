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

import { AuthenticationSequenceInterface } from "@wso2is/admin.applications.v1/models/application";
import useConnectionsForGroupMapping from "@wso2is/admin.connections.v1/hooks/use-connections-for-group-mapping";
import { ConnectionInterface } from "@wso2is/admin.connections.v1/models/connection";
import useUIConfig from "@wso2is/admin.core.v1/hooks/use-ui-configs";
import { MutableRefObject, useEffect, useMemo, useRef, useState } from "react";
import { getConnectionNamesInFlow } from "../utils/get-connection-names-in-flow";

/**
 * Result of {@link useConnectionsAddedForGroupMapping}.
 */
interface UseConnectionsAddedForGroupMappingInterface {
    /**
     * Connections the last update added to the login flow whose groups can be mapped to roles.
     */
    connections: ConnectionInterface[];
    /**
     * Call when the login flow is updated, to compare the next loaded flow with the one before the update.
     */
    onUpdate: () => void;
    /**
     * Forgets the last update, so no connections are returned until the next one.
     */
    dismiss: () => void;
}

/**
 * Finds the connections that the last update added to a login flow and whose groups can be mapped to roles, so
 * admins can be told to map them. Nothing is fetched until the flow is updated.
 *
 * @param authenticationSequence - Login flow as loaded.
 * @returns Connections added for group mapping, and handlers for updates and dismissal.
 */
const useConnectionsAddedForGroupMapping = (
    authenticationSequence: AuthenticationSequenceInterface
): UseConnectionsAddedForGroupMappingInterface => {
    const { UIConfig } = useUIConfig();

    const [ namesBeforeUpdate, setNamesBeforeUpdate ] = useState<Set<string>>(null);

    // The flow editor changes the loaded steps in place, so the names are read when the flow loads.
    const loadedNames: MutableRefObject<Set<string>> = useRef<Set<string>>(new Set<string>());

    const excludedNames: string[] = UIConfig?.platformIdentityProviderName
        ? [ UIConfig.platformIdentityProviderName ]
        : [];

    useEffect(() => {
        loadedNames.current = getConnectionNamesInFlow(authenticationSequence, excludedNames);
    }, [ authenticationSequence ]);

    const addedNames: string[] = useMemo(() => {
        if (!namesBeforeUpdate) {
            return [];
        }

        return [ ...getConnectionNamesInFlow(authenticationSequence, excludedNames) ]
            .filter((name: string) => !namesBeforeUpdate.has(name));
    }, [ authenticationSequence, namesBeforeUpdate ]);

    const { data: connections } = useConnectionsForGroupMapping(addedNames);

    return {
        connections,
        dismiss: () => setNamesBeforeUpdate(null),
        onUpdate: () => setNamesBeforeUpdate(loadedNames.current)
    };
};

export default useConnectionsAddedForGroupMapping;
