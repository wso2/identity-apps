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

import { describe, expect, it } from "vitest";
import { getFlattenedInitialValues, isClaimFlagTrue } from "../profile-utils";

describe("isClaimFlagTrue", () => {
    it("treats only true values as true", () => {
        expect(isClaimFlagTrue(true)).toBe(true);
        expect(isClaimFlagTrue("true")).toBe(true);
        expect(isClaimFlagTrue("TRUE")).toBe(true);
    });

    it("does not treat the string \"false\" or empty values as true", () => {
        expect(isClaimFlagTrue("false")).toBe(false);
        expect(isClaimFlagTrue(false)).toBe(false);
        expect(isClaimFlagTrue(undefined)).toBe(false);
        expect(isClaimFlagTrue(null)).toBe(false);
        expect(isClaimFlagTrue("")).toBe(false);
    });
});

describe("getFlattenedInitialValues verified email addresses", () => {
    const systemSchema: string = "urn:scim:wso2:schema";
    const schema: any[] = [ "emailAddresses", "verifiedEmailAddresses", "emailVerified" ].map((name: string) => ({
        extended: true,
        multiValued: name !== "emailVerified",
        name,
        schemaId: systemSchema,
        type: "STRING"
    }));
    const getVerifiedEmailAddresses = (emailVerified: unknown): unknown => {
        const profileData: any = {
            emails: [ "test3@test.com" ],
            id: "1",
            [systemSchema]: {
                emailAddresses: [ "test1@test.com", "test3@test.com" ],
                emailVerified
            },
            userName: "user"
        };
        const result: any = getFlattenedInitialValues(profileData, schema, true, true, false);

        return result?.[systemSchema]?.verifiedEmailAddresses;
    };

    it("does not add the primary email when emailVerified is the string \"false\"", () => {
        expect(getVerifiedEmailAddresses("false")).toBeUndefined();
    });

    it("adds the primary email when emailVerified is \"true\"", () => {
        expect(getVerifiedEmailAddresses("true")).toEqual([ "test3@test.com" ]);
    });
});
