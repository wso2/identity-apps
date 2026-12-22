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

/* eslint-env vitest */

import CompatibilitySettingsContext from "@wso2is/admin.core.v1/context/compatibility-settings-context";
import { CompatibilitySettingsInterface } from "@wso2is/admin.core.v1/models/config";
import { renderHook } from "@testing-library/react";
import React, { PropsWithChildren, ReactElement } from "react";
import { ActionsConstants } from "../../constants/actions-constants";
import useHiddenRuleValues from "../use-hidden-rule-values";

const getHiddenValues = (actionType: string, compatibilitySettings: CompatibilitySettingsInterface): string[] =>
    renderHook(() => useHiddenRuleValues(actionType), {
        wrapper: ({ children }: PropsWithChildren): ReactElement => (
            <CompatibilitySettingsContext.Provider value={ { compatibilitySettings, isLoading: false } }>
                { children }
            </CompatibilitySettingsContext.Provider>
        )
    }).result.current;

describe("useHiddenRuleValues", () => {
    describe.each([
        [ ActionsConstants.PRE_ISSUE_ACCESS_TOKEN_API_PATH, "preIssueAccessTokenAction", "preIssueIdTokenAction" ],
        [ ActionsConstants.PRE_ISSUE_ID_TOKEN_API_PATH, "preIssueIdTokenAction", "preIssueAccessTokenAction" ]
    ])("%s", (actionType: string, group: string, otherGroup: string) => {
        it("offers token exchange when the setting of the action is enabled", () => {
            expect(getHiddenValues(actionType, { [group]: { enableForTokenExchangeGrant: "true" } })).toEqual([]);
        });

        it.each([
            [ "disabled", { [group]: { enableForTokenExchangeGrant: "false" } } ],
            [ "not available", {} ],
            [ "enabled only for the other action", { [otherGroup]: { enableForTokenExchangeGrant: "true" } } ]
        ])("hides token exchange when the setting is %s", (_: string, settings: CompatibilitySettingsInterface) => {
            expect(getHiddenValues(actionType, settings)).toEqual([ ActionsConstants.TOKEN_EXCHANGE_GRANT_TYPE ]);
        });
    });

    it("hides nothing for other action types", () => {
        expect(getHiddenValues(ActionsConstants.PRE_UPDATE_PASSWORD_API_PATH, {})).toEqual([]);
    });
});
