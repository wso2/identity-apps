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
import { describe, expect, it } from "vitest";
import { getConnectionNamesInFlow } from "../get-connection-names-in-flow";

const sequence: AuthenticationSequenceInterface = {
    steps: [
        {
            id: 1,
            options: [
                { authenticator: "BasicAuthenticator", idp: "LOCAL" },
                { authenticator: "OpenIDConnectAuthenticator", idp: "Okta" },
                { authenticator: "OpenIDConnectAuthenticator", idp: "Platform IdP" }
            ]
        },
        { id: 2, options: [ { authenticator: "OpenIDConnectAuthenticator", idp: "Okta" } ] }
    ]
};

describe("getConnectionNamesInFlow", () => {
    it("lists each connection once and leaves out local authenticators", () => {
        expect([ ...getConnectionNamesInFlow(sequence) ]).toEqual([ "Okta", "Platform IdP" ]);
    });

    it("leaves out the excluded connections", () => {
        expect([ ...getConnectionNamesInFlow(sequence, [ "Platform IdP" ]) ]).toEqual([ "Okta" ]);
    });

    it("returns nothing for a missing flow", () => {
        expect(getConnectionNamesInFlow(undefined).size).toBe(0);
    });
});
