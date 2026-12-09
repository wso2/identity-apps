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

import Stack from "@oxygen-ui/react/Stack";
import TextField from "@oxygen-ui/react/TextField";
import Typography from "@oxygen-ui/react/Typography";
import { IdentifiableComponentInterface } from "@wso2is/core/models";
import React, { ChangeEvent, FocusEvent, FunctionComponent, ReactElement, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AUTHSIGNAL_ACTION_CODE_META_KEY } from "../../../hooks/use-authsignal-action-code-validation";
import { CommonResourcePropertiesPropsInterface } from "../resource-properties";

/**
 * Props interface of {@link AuthsignalProperties}
 */
type AuthsignalPropertiesPropsInterface = CommonResourcePropertiesPropsInterface & IdentifiableComponentInterface;

/**
 * Properties of a step using the Authsignal executor.
 *
 * @param props - Props injected to the component.
 * @returns AuthsignalProperties component.
 */
const AuthsignalProperties: FunctionComponent<AuthsignalPropertiesPropsInterface> = ({
    resource,
    ["data-componentid"]: componentId = "authsignal-properties",
    onChange
}: AuthsignalPropertiesPropsInterface): ReactElement => {
    const { t } = useTranslation();

    const actionCode: string =
        (resource?.data?.action?.executor?.meta?.[ AUTHSIGNAL_ACTION_CODE_META_KEY ] as string) ?? "";
    const [ isActionCodeEmpty, setIsActionCodeEmpty ] = useState<boolean>(!actionCode.trim());

    useEffect(() => {
        setIsActionCodeEmpty(!actionCode.trim());
    }, [ resource?.id, actionCode ]);

    return (
        <Stack gap={ 2 } data-componentid={ componentId }>
            <Typography variant="body2">
                { t("flows:core.executions.authsignal.description") }
            </Typography>
            <TextField
                // Remount per step so the uncontrolled value follows the selected step.
                key={ resource?.id }
                fullWidth
                required
                // The Oxygen text field renders its own label, which needs the required marker separately.
                InputLabelProps={ { required: true } }
                size="small"
                label={ t("flows:core.executions.authsignal.actionCode.label") }
                placeholder={ t("flows:core.executions.authsignal.actionCode.placeholder") }
                error={ isActionCodeEmpty }
                helperText={ isActionCodeEmpty
                    ? t("flows:core.executions.authsignal.actionCode.validation.required")
                    : t("flows:core.executions.authsignal.actionCode.hint") }
                defaultValue={ actionCode }
                onChange={ (event: ChangeEvent<HTMLInputElement>): void => {
                    setIsActionCodeEmpty(!event.target.value.trim());
                } }
                onBlur={ (event: FocusEvent<HTMLInputElement>): void => {
                    const trimmedActionCode: string = event.target.value.trim();

                    // Show the stored value, as the field is uncontrolled.
                    event.target.value = trimmedActionCode;

                    if (trimmedActionCode !== actionCode) {
                        onChange(
                            `action.executor.meta.${ AUTHSIGNAL_ACTION_CODE_META_KEY }`,
                            trimmedActionCode,
                            resource
                        );
                    }
                } }
                data-componentid={ `${componentId}-action-code` }
            />
        </Stack>
    );
};

export default AuthsignalProperties;
