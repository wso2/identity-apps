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

import { ConnectionUIConstants } from "../constants/connection-ui-constants";
import { CommonPluggableComponentPropertyInterface } from "../models/connection";

const {
    BASIC_AUTH_ENABLED_KEY,
    CLIENT_SECRET_KEY,
    CLIENT_SECRET_MECHANISM,
    CLIENT_SECRET_METHOD_FIELD_KEY,
    METHODS,
    METHOD_KEY
} = ConnectionUIConstants.OIDC_CLIENT_AUTHENTICATION;

/**
 * Checks whether a client authentication method sends the client secret.
 *
 * @param method - Client authentication method.
 * @returns `true` for `client_secret_basic` and `client_secret_post`.
 */
export const isOIDCClientSecretMethod = (method: string): boolean => {
    return method === METHODS.CLIENT_SECRET_BASIC || method === METHODS.CLIENT_SECRET_POST;
};

/**
 * Resolves the client authentication method a connection uses. Connections saved before the method could be chosen
 * have no method, and the older basic authentication flag decides between the two client secret methods.
 *
 * @param properties - Connection properties.
 * @returns The client authentication method.
 */
export const resolveOIDCClientAuthenticationMethod = (
    properties: CommonPluggableComponentPropertyInterface[]
): string => {
    const method: string = properties?.find(
        (property: CommonPluggableComponentPropertyInterface) => property?.key === METHOD_KEY
    )?.value?.trim();

    if (method) {
        return method;
    }

    const isBasicAuthEnabled: boolean = properties?.find(
        (property: CommonPluggableComponentPropertyInterface) => property?.key === BASIC_AUTH_ENABLED_KEY
    )?.value === "true";

    return isBasicAuthEnabled ? METHODS.CLIENT_SECRET_BASIC : METHODS.CLIENT_SECRET_POST;
};

/**
 * Gets the mechanism shown in the first level of the picker, where both client secret methods are one choice.
 *
 * @param method - Client authentication method.
 * @returns The mechanism.
 */
export const getOIDCClientAuthenticationMechanism = (method: string): string => {
    return isOIDCClientSecretMethod(method) ? CLIENT_SECRET_MECHANISM : method;
};

/**
 * Turns the picker's two form fields into the saved properties: sets the client authentication method, drops the
 * form-only field and the older basic authentication flag, which the method replaces, and drops the client secret
 * when the mechanism doesn't use one.
 *
 * @param properties - Properties built from the form values.
 * @param clientSecretMethod - Client secret method chosen in the form, used when the mechanism is client secret.
 * @returns Properties to save.
 */
export const applyOIDCClientAuthenticationSelection = (
    properties: CommonPluggableComponentPropertyInterface[],
    clientSecretMethod: string
): CommonPluggableComponentPropertyInterface[] => {
    const mechanism: string = properties.find(
        (property: CommonPluggableComponentPropertyInterface) => property.key === METHOD_KEY
    )?.value;
    const method: string = mechanism === CLIENT_SECRET_MECHANISM
        ? (isOIDCClientSecretMethod(clientSecretMethod) ? clientSecretMethod : METHODS.CLIENT_SECRET_BASIC)
        : mechanism;

    const savedProperties: CommonPluggableComponentPropertyInterface[] = properties.filter(
        (property: CommonPluggableComponentPropertyInterface) => ![
            METHOD_KEY,
            BASIC_AUTH_ENABLED_KEY,
            CLIENT_SECRET_METHOD_FIELD_KEY
        ].includes(property.key)
        && !(property.key === CLIENT_SECRET_KEY && mechanism && mechanism !== CLIENT_SECRET_MECHANISM)
    );

    if (method) {
        savedProperties.push({ key: METHOD_KEY, value: method });
    }

    return savedProperties;
};
