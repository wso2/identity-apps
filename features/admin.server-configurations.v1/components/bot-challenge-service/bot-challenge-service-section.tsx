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

import Box from "@oxygen-ui/react/Box";
import Typography from "@oxygen-ui/react/Typography";
import { AlertLevels, IdentifiableComponentInterface } from "@wso2is/core/models";
import { addAlert } from "@wso2is/core/store";
import {
    CheckboxFieldAdapter,
    FinalForm,
    FinalFormField,
    FormRenderProps,
    SelectFieldAdapter,
    TextFieldAdapter
} from "@wso2is/forms";
import { EmphasizedSegment, PrimaryButton } from "@wso2is/react-components";
import React, { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { Dispatch } from "redux";
import { getConnectorDetails, updateGovernanceConnector } from "../../api/governance-connectors";
import { ServerConfigurationsConstants } from "../../constants/server-configurations-constants";
import {
    ConnectorPropertyInterface,
    GovernanceConnectorInterface,
    UpdateGovernanceConnectorConfigInterface
} from "../../models/governance-connectors";

/**
 * Props for the bot challenge service section.
 */
interface BotChallengeServiceSectionPropsInterface extends IdentifiableComponentInterface {
    /**
     * Whether the user can only view the settings.
     */
    readOnly?: boolean;
}

/**
 * Form values of the section.
 */
interface BotChallengeServiceFormValuesInterface {
    enable: boolean;
    uri: string;
    authType: string;
    authUsername: string;
    authSecret: string;
    allowedHeaders: string;
    timeoutMs: string;
    retryCount: string;
    allowOnError: boolean;
}

/**
 * Connector property behind each form field.
 */
const PROPERTY_NAMES: Record<keyof BotChallengeServiceFormValuesInterface, string> = {
    allowOnError: "botChallenge.allowOnError",
    allowedHeaders: "botChallenge.endpoint.allowedHeaders",
    authSecret: "__secret__botChallenge.endpoint.authSecret",
    authType: "botChallenge.endpoint.authType",
    authUsername: "botChallenge.endpoint.authUsername",
    enable: "botChallenge.enable",
    retryCount: "botChallenge.retryCount",
    timeoutMs: "botChallenge.timeoutMs",
    uri: "botChallenge.endpoint.uri"
};

const BOOLEAN_FIELDS: Array<keyof BotChallengeServiceFormValuesInterface> = [
    "enable", "allowOnError"
];

/**
 * The connector stores "none" for an empty text value, because its generic form requires every text field.
 */
const NONE: string = "none";

const I18N_PREFIX: string = "governanceConnectors:connectorCategories.loginAttemptsSecurity.connectors." +
    "botChallengeService.";

/**
 * Section of the bot detection page that configures the organization's bot challenge service: the external
 * service that decides whether a protected page shows reCAPTCHA and verifies the token. It renders nothing when
 * the server doesn't offer the bot challenge service connector.
 *
 * @param props - Props injected to the component.
 * @returns Bot challenge service section.
 */
const BotChallengeServiceSection: FunctionComponent<BotChallengeServiceSectionPropsInterface> = ({
    readOnly,
    [ "data-componentid" ]: componentId = "bot-challenge-service"
}: BotChallengeServiceSectionPropsInterface): ReactElement => {

    const { t } = useTranslation();
    const dispatch: Dispatch = useDispatch();

    const [ connector, setConnector ] = useState<GovernanceConnectorInterface>(undefined);
    const [ isSubmitting, setIsSubmitting ] = useState<boolean>(false);

    useEffect(() => {
        loadConnector();
    }, []);

    const loadConnector = (): void => {
        getConnectorDetails(
            ServerConfigurationsConstants.LOGIN_ATTEMPT_SECURITY_CONNECTOR_CATEGORY_ID,
            ServerConfigurationsConstants.BOT_CHALLENGE_SERVICE_CONNECTOR_ID
        )
            .then((response: GovernanceConnectorInterface) => setConnector(response))
            // The connector exists only when the server enables bot detection; otherwise there's nothing to show.
            .catch(() => setConnector(undefined));
    };

    /**
     * Read the connector's values into form values.
     *
     * @returns Initial form values.
     */
    const resolveInitialValues = (): BotChallengeServiceFormValuesInterface => {
        const values: Record<string, string> = {};

        connector?.properties?.forEach((property: ConnectorPropertyInterface) => {
            values[ property.name ] = property.value;
        });

        const text = (field: keyof BotChallengeServiceFormValuesInterface): string => {
            const value: string = values[ PROPERTY_NAMES[ field ] ];

            return !value || value.toLowerCase() === NONE ? "" : value;
        };
        const flag = (field: keyof BotChallengeServiceFormValuesInterface): boolean =>
            values[ PROPERTY_NAMES[ field ] ] === "true";

        return {
            allowOnError: flag("allowOnError"),
            allowedHeaders: text("allowedHeaders"),
            authSecret: text("authSecret"),
            authType: text("authType").toUpperCase() || "NONE",
            authUsername: text("authUsername"),
            enable: flag("enable"),
            retryCount: text("retryCount") || "0",
            timeoutMs: text("timeoutMs") || "1000",
            uri: text("uri")
        };
    };

    const validate = (values: BotChallengeServiceFormValuesInterface): Record<string, string> => {
        const errors: Record<string, string> = {};

        if (!values.enable) {
            return errors;
        }
        if (!values.uri) {
            errors.uri = t(I18N_PREFIX + "validations.required");
        } else if (!/^https:\/\/[^\s/]+/i.test(values.uri) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i
            .test(values.uri)) {
            errors.uri = t(I18N_PREFIX + "validations.uri");
        }
        if ((values.authType === "BASIC" || values.authType === "API_KEY") && !values.authUsername) {
            errors.authUsername = t(I18N_PREFIX + "validations.required");
        }
        if (values.authType !== "NONE" && !values.authSecret) {
            errors.authSecret = t(I18N_PREFIX + "validations.required");
        }
        if (values.timeoutMs && !(/^\d+$/.test(values.timeoutMs) && parseInt(values.timeoutMs, 10) > 0)) {
            errors.timeoutMs = t(I18N_PREFIX + "validations.timeout");
        }
        if (values.retryCount && !/^[0-3]$/.test(values.retryCount)) {
            errors.retryCount = t(I18N_PREFIX + "validations.retryCount");
        }

        return errors;
    };

    const handleSubmit = (values: BotChallengeServiceFormValuesInterface): void => {
        const data: UpdateGovernanceConnectorConfigInterface = {
            operation: "UPDATE",
            properties: []
        };

        (Object.keys(PROPERTY_NAMES) as Array<keyof BotChallengeServiceFormValuesInterface>)
            .forEach((field: keyof BotChallengeServiceFormValuesInterface) => {
                const value: string | boolean = values[ field ];

                data.properties.push({
                    name: PROPERTY_NAMES[ field ],
                    value: BOOLEAN_FIELDS.includes(field)
                        ? String(Boolean(value))
                        : (String(value ?? "").trim() || NONE)
                });
            });

        setIsSubmitting(true);
        updateGovernanceConnector(
            data,
            ServerConfigurationsConstants.LOGIN_ATTEMPT_SECURITY_CONNECTOR_CATEGORY_ID,
            ServerConfigurationsConstants.BOT_CHALLENGE_SERVICE_CONNECTOR_ID
        )
            .then(() => {
                dispatch(addAlert({
                    description: t(I18N_PREFIX + "notifications.update.success.description"),
                    level: AlertLevels.SUCCESS,
                    message: t(I18N_PREFIX + "notifications.update.success.message")
                }));
                loadConnector();
            })
            .catch(() => {
                dispatch(addAlert({
                    description: t(I18N_PREFIX + "notifications.update.error.description"),
                    level: AlertLevels.ERROR,
                    message: t(I18N_PREFIX + "notifications.update.error.message")
                }));
            })
            .finally(() => setIsSubmitting(false));
    };

    /**
     * Label of the secret field for an authentication type.
     */
    const resolveSecretLabel = (authType: string): string => {
        switch (authType) {
            case "BASIC":
                return t(I18N_PREFIX + "fields.password.label");
            case "BEARER":
                return t(I18N_PREFIX + "fields.token.label");
            default:
                return t(I18N_PREFIX + "fields.apiKey.label");
        }
    };

    const renderCheckbox = (name: keyof BotChallengeServiceFormValuesInterface, disabled: boolean): ReactElement => (
        <FinalFormField
            ariaLabel={ t(I18N_PREFIX + "fields." + name + ".label") }
            data-componentid={ `${ componentId }-${ name }` }
            name={ name }
            component={ CheckboxFieldAdapter }
            readOnly={ disabled }
            disabled={ disabled }
            label={ (
                <Box>
                    <Typography variant="body1" component="span">
                        { t(I18N_PREFIX + "fields." + name + ".label") }
                    </Typography>
                    <Typography variant="caption" component="div" color="text.secondary">
                        { t(I18N_PREFIX + "fields." + name + ".hint") }
                    </Typography>
                </Box>
            ) }
        />
    );

    if (!connector) {
        return null;
    }

    return (
        <EmphasizedSegment className="form-wrapper" padded={ "very" } data-componentid={ componentId }>
            <Box mb={ 3 }>
                <Typography variant="h5">{ t(I18N_PREFIX + "title") }</Typography>
                <Typography variant="body2" color="text.secondary">{ t(I18N_PREFIX + "description") }</Typography>
            </Box>
            <FinalForm
                onSubmit={ handleSubmit }
                validate={ validate }
                initialValues={ resolveInitialValues() }
                render={ ({ handleSubmit: submit, values }: FormRenderProps<BotChallengeServiceFormValuesInterface>
                ) => {
                    const fieldsDisabled: boolean = readOnly || !values.enable;
                    const authType: string = values.authType;

                    return (
                        <form onSubmit={ submit } data-componentid={ `${ componentId }-form` }>
                            <Box mb={ 2 }>
                                { renderCheckbox("enable", readOnly) }
                            </Box>
                            <Box width="60%" mb={ 2 }>
                                <FinalFormField
                                    ariaLabel={ t(I18N_PREFIX + "fields.uri.label") }
                                    data-componentid={ `${ componentId }-uri` }
                                    name="uri"
                                    component={ TextFieldAdapter }
                                    label={ t(I18N_PREFIX + "fields.uri.label") }
                                    helperText={ t(I18N_PREFIX + "fields.uri.hint") }
                                    placeholder={ t(I18N_PREFIX + "fields.uri.placeholder") }
                                    required={ values.enable }
                                    readOnly={ fieldsDisabled }
                                    disabled={ fieldsDisabled }
                                />
                            </Box>
                            <Box width="60%" mb={ 2 }>
                                <FinalFormField
                                    ariaLabel={ t(I18N_PREFIX + "fields.authType.label") }
                                    data-componentid={ `${ componentId }-auth-type` }
                                    name="authType"
                                    component={ SelectFieldAdapter }
                                    label={ t(I18N_PREFIX + "fields.authType.label") }
                                    options={ [
                                        { text: t(I18N_PREFIX + "fields.authType.options.none"), value: "NONE" },
                                        { text: t(I18N_PREFIX + "fields.authType.options.basic"), value: "BASIC" },
                                        { text: t(I18N_PREFIX + "fields.authType.options.bearer"), value: "BEARER" },
                                        { text: t(I18N_PREFIX + "fields.authType.options.apiKey"), value: "API_KEY" }
                                    ] }
                                    readOnly={ fieldsDisabled }
                                    disabled={ fieldsDisabled }
                                />
                            </Box>
                            { (authType === "BASIC" || authType === "API_KEY") && (
                                <Box width="60%" mb={ 2 }>
                                    <FinalFormField
                                        ariaLabel={ authType === "BASIC"
                                            ? t(I18N_PREFIX + "fields.username.label")
                                            : t(I18N_PREFIX + "fields.headerName.label") }
                                        data-componentid={ `${ componentId }-auth-username` }
                                        name="authUsername"
                                        component={ TextFieldAdapter }
                                        label={ authType === "BASIC"
                                            ? t(I18N_PREFIX + "fields.username.label")
                                            : t(I18N_PREFIX + "fields.headerName.label") }
                                        helperText={ authType === "API_KEY"
                                            ? t(I18N_PREFIX + "fields.headerName.hint") : undefined }
                                        required={ values.enable }
                                        readOnly={ fieldsDisabled }
                                        disabled={ fieldsDisabled }
                                    />
                                </Box>
                            ) }
                            { authType !== "NONE" && (
                                <Box width="60%" mb={ 2 }>
                                    <FinalFormField
                                        ariaLabel={ resolveSecretLabel(authType) }
                                        data-componentid={ `${ componentId }-auth-secret` }
                                        name="authSecret"
                                        component={ TextFieldAdapter }
                                        type="password"
                                        autoComplete="new-password"
                                        label={ resolveSecretLabel(authType) }
                                        required={ values.enable }
                                        readOnly={ fieldsDisabled }
                                        disabled={ fieldsDisabled }
                                    />
                                </Box>
                            ) }
                            <Box width="60%" mb={ 2 }>
                                <FinalFormField
                                    ariaLabel={ t(I18N_PREFIX + "fields.allowedHeaders.label") }
                                    data-componentid={ `${ componentId }-allowed-headers` }
                                    name="allowedHeaders"
                                    component={ TextFieldAdapter }
                                    label={ t(I18N_PREFIX + "fields.allowedHeaders.label") }
                                    helperText={ t(I18N_PREFIX + "fields.allowedHeaders.hint") }
                                    placeholder={ t(I18N_PREFIX + "fields.allowedHeaders.placeholder") }
                                    readOnly={ fieldsDisabled }
                                    disabled={ fieldsDisabled }
                                />
                            </Box>
                            <Box width="30%" mb={ 3 }>
                                <FinalFormField
                                    ariaLabel={ t(I18N_PREFIX + "fields.timeoutMs.label") }
                                    data-componentid={ `${ componentId }-timeout` }
                                    name="timeoutMs"
                                    component={ TextFieldAdapter }
                                    label={ t(I18N_PREFIX + "fields.timeoutMs.label") }
                                    helperText={ t(I18N_PREFIX + "fields.timeoutMs.hint") }
                                    readOnly={ fieldsDisabled }
                                    disabled={ fieldsDisabled }
                                />
                            </Box>
                            <Box width="30%" mb={ 3 }>
                                <FinalFormField
                                    ariaLabel={ t(I18N_PREFIX + "fields.retryCount.label") }
                                    data-componentid={ `${ componentId }-retry-count` }
                                    name="retryCount"
                                    component={ TextFieldAdapter }
                                    label={ t(I18N_PREFIX + "fields.retryCount.label") }
                                    helperText={ t(I18N_PREFIX + "fields.retryCount.hint") }
                                    readOnly={ fieldsDisabled }
                                    disabled={ fieldsDisabled }
                                />
                            </Box>
                            <Box mb={ 3 }>{ renderCheckbox("allowOnError", fieldsDisabled) }</Box>
                            <PrimaryButton
                                size="small"
                                type="submit"
                                disabled={ isSubmitting || readOnly }
                                loading={ isSubmitting }
                                data-componentid={ `${ componentId }-update-button` }
                            >
                                { t("common:update") }
                            </PrimaryButton>
                        </form>
                    );
                } }
            />
        </EmphasizedSegment>
    );
};

export default BotChallengeServiceSection;
