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

import useCompatibilitySettings from "@wso2is/admin.core.v1/hooks/use-compatibility-settings";
import { CompatibilitySettingsInterface } from "@wso2is/admin.core.v1/models/config";
import { useMemo } from "react";
import { ActionsConstants } from "../constants/actions-constants";

/**
 * Hook to get the rule values that should not be offered for an action type in the current organization.
 *
 * The rule metadata lists the token exchange grant type for every organization, but the token issuance actions are
 * executed for it only when the compatibility setting of the action is enabled. The grant type is hidden unless the
 * setting is known to be enabled.
 *
 * @param actionTypeApiPath - API path of the action type.
 * @returns Names of the values to hide.
 */
const useHiddenRuleValues = (actionTypeApiPath: string): string[] => {
    const { compatibilitySettings } = useCompatibilitySettings();

    return useMemo(() => {
        const settings: CompatibilitySettingsInterface | undefined = compatibilitySettings;
        let isTokenExchangeEnabled: boolean;

        switch (actionTypeApiPath) {
            case ActionsConstants.PRE_ISSUE_ACCESS_TOKEN_API_PATH:
                isTokenExchangeEnabled = settings?.preIssueAccessTokenAction?.enableForTokenExchangeGrant === "true";

                break;
            case ActionsConstants.PRE_ISSUE_ID_TOKEN_API_PATH:
                isTokenExchangeEnabled = settings?.preIssueIdTokenAction?.enableForTokenExchangeGrant === "true";

                break;
            default:
                return [];
        }

        return isTokenExchangeEnabled ? [] : [ ActionsConstants.TOKEN_EXCHANGE_GRANT_TYPE ];
    }, [ actionTypeApiPath, compatibilitySettings ]);
};

export default useHiddenRuleValues;
