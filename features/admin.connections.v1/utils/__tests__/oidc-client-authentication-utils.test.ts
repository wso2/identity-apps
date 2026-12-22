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

import { CommonPluggableComponentPropertyInterface } from "../../models/connection";
import {
    applyOIDCClientAuthenticationSelection,
    getOIDCClientAuthenticationMechanism,
    resolveOIDCClientAuthenticationMethod
} from "../oidc-client-authentication-utils";

describe("OIDC client authentication utils", () => {
    describe("resolveOIDCClientAuthenticationMethod", () => {
        it("uses the saved method when there is one", () => {
            expect(resolveOIDCClientAuthenticationMethod([
                { key: "ClientAuthenticationMethod", value: "private_key_jwt" },
                { key: "IsBasicAuthEnabled", value: "true" }
            ])).toBe("private_key_jwt");
        });

        it("falls back to the basic authentication flag for older connections", () => {
            expect(resolveOIDCClientAuthenticationMethod([ { key: "IsBasicAuthEnabled", value: "true" } ]))
                .toBe("client_secret_basic");
            expect(resolveOIDCClientAuthenticationMethod([ { key: "IsBasicAuthEnabled", value: "false" } ]))
                .toBe("client_secret_post");
            expect(resolveOIDCClientAuthenticationMethod([ { key: "ClientAuthenticationMethod", value: " " } ]))
                .toBe("client_secret_post");
            expect(resolveOIDCClientAuthenticationMethod(undefined)).toBe("client_secret_post");
        });
    });

    describe("getOIDCClientAuthenticationMechanism", () => {
        it("groups both client secret methods", () => {
            expect(getOIDCClientAuthenticationMechanism("client_secret_basic")).toBe("client_secret");
            expect(getOIDCClientAuthenticationMechanism("client_secret_post")).toBe("client_secret");
            expect(getOIDCClientAuthenticationMechanism("tls_client_auth")).toBe("tls_client_auth");
        });
    });

    describe("applyOIDCClientAuthenticationSelection", () => {
        const formProperties = (mechanism: string): CommonPluggableComponentPropertyInterface[] => [
            { key: "ClientId", value: "client" },
            { key: "ClientSecret", value: "secret" },
            { key: "ClientAuthenticationMethod", value: mechanism },
            { key: "ClientSecretAuthenticationMethod", value: "client_secret_post" },
            { key: "IsBasicAuthEnabled", value: "true" }
        ];

        it("saves the client secret method picked in the form, with the secret", () => {
            expect(applyOIDCClientAuthenticationSelection(formProperties("client_secret"), "client_secret_post"))
                .toEqual([
                    { key: "ClientId", value: "client" },
                    { key: "ClientSecret", value: "secret" },
                    { key: "ClientAuthenticationMethod", value: "client_secret_post" }
                ]);
        });

        it("saves other mechanisms as they are, without the secret", () => {
            expect(applyOIDCClientAuthenticationSelection(formProperties("private_key_jwt"), "client_secret_post"))
                .toEqual([
                    { key: "ClientId", value: "client" },
                    { key: "ClientAuthenticationMethod", value: "private_key_jwt" }
                ]);
        });

        it("defaults to the authorization header when no client secret method was sent", () => {
            expect(applyOIDCClientAuthenticationSelection(formProperties("client_secret"), undefined))
                .toContainEqual({ key: "ClientAuthenticationMethod", value: "client_secret_basic" });
        });
    });
});
