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

import {
    AuthenticationSequenceInterface,
    AuthenticationStepInterface,
    AuthenticatorInterface
} from "@wso2is/admin.applications.v1/models/application";
import { LocalAuthenticatorConstants } from "@wso2is/admin.connections.v1/constants/local-authenticator-constants";

/**
 * Names of the connections a login flow uses. Local authenticators are left out.
 *
 * @param authenticationSequence - Login flow.
 * @param excludedNames - Connection names to leave out, such as a platform-managed connection.
 * @returns Connection names in the flow.
 */
export const getConnectionNamesInFlow = (
    authenticationSequence: AuthenticationSequenceInterface,
    excludedNames: string[] = []
): Set<string> => {
    const names: Set<string> = new Set<string>();

    authenticationSequence?.steps?.forEach((step: AuthenticationStepInterface) => {
        step?.options?.forEach((option: AuthenticatorInterface) => {
            if (option?.idp
                && option.idp !== LocalAuthenticatorConstants.LOCAL_IDP_IDENTIFIER
                && !excludedNames.includes(option.idp)) {
                names.add(option.idp);
            }
        });
    });

    return names;
};
