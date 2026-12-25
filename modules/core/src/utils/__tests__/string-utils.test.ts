/**
 * Copyright (c) 2025, WSO2 LLC. (https://www.wso2.com).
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

import { StringUtils } from "../string-utils";

describe("Test isEqualCaseInsensitive function", () => {

    test("Should return true for case-insensitive comparison of `test` and `test`",
        () => {
            expect(StringUtils.isEqualCaseInsensitive("test", "test")).toBe(true);
        }
    );

    test("Should return true for case-insensitive comparison of `TEST` and `test`",
        () => {
            expect(StringUtils.isEqualCaseInsensitive("TEST", "test")).toBe(true);
        }
    );

    test("Should return true for case-insensitive comparison of `test` and `Test`",
        () => {
            expect(StringUtils.isEqualCaseInsensitive("test", "Test")).toBe(true);
        }
    );

    test("Should return false for case-insensitive comparison of `test` and `test1`",
        () => {
            expect(StringUtils.isEqualCaseInsensitive("test", "test1")).toBe(false);
        }
    );
});

describe("StringUtils.removeSlashesFromPath", (): void => {
    test("removes repeated slashes at both ends by default and preserves inner separators", (): void => {
        expect(StringUtils.removeSlashesFromPath("///tenant/assets//logos///")).toBe("tenant/assets//logos");
    });

    test("removes only leading slashes when the trailing slash must be preserved", (): void => {
        expect(StringUtils.removeSlashesFromPath("//assets/logos/", true, false)).toBe("assets/logos/");
    });

    test("removes only trailing slashes from a URL prefix without changing the scheme", (): void => {
        expect(StringUtils.removeSlashesFromPath("https://example.org/tenant///", false, true))
            .toBe("https://example.org/tenant");
    });

    test("preserves both ends when trimming is disabled", (): void => {
        expect(StringUtils.removeSlashesFromPath("/tenant/assets/", false, false)).toBe("/tenant/assets/");
    });

    test("returns an empty string for a path made entirely of slashes", (): void => {
        expect(StringUtils.removeSlashesFromPath("///")).toBe("");
    });
});
