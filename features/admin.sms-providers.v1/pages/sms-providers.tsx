/**
 * Copyright (c) 2023-2024, WSO2 LLC. (https://www.wso2.com).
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

import { Show, useRequiredScopes } from "@wso2is/access-control";
import { AppConstants } from "@wso2is/admin.core.v1/constants/app-constants";
import { history } from "@wso2is/admin.core.v1/helpers/history";
import { FeatureConfigInterface } from "@wso2is/admin.core.v1/models/config";
import { AppState } from "@wso2is/admin.core.v1/store";
import { IdentityAppsApiException } from "@wso2is/core/exceptions";
import { AlertLevels, IdentifiableComponentInterface } from "@wso2is/core/models";
import { addAlert } from "@wso2is/core/store";
import { FinalForm, FormRenderProps } from "@wso2is/forms";
import {
    ConfirmationModal,
    DangerZone,
    DangerZoneGroup,
    DocumentationLink,
    InfoCard,
    PageLayout,
    useDocumentation
} from "@wso2is/react-components";
import { FormApi } from "final-form";
import React, { Dispatch, FunctionComponent, MutableRefObject, ReactElement, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Divider, Grid, Placeholder } from "semantic-ui-react";
import CustomSMSProvider from "./custom-sms-provider";
import TwilioSMSProvider from "./twilio-sms-provider";
import VonageSMSProvider from "./vonage-sms-provider";
import { createSMSProvider, deleteSMSProviders, updateSMSProvider, useSMSProviders } from "../api/sms-provider";
import { providerCards } from "../configs/provider-cards";
import { SMSProviderConstants } from "../constants/sms-provider-constants";
import {
    AuthType,
    ContentType,
    SMSProviderAPIInterface,
    SMSProviderAPIResponseInterface,
    SMSProviderCardInterface,
    SMSProviderConfigFormErrorValidationsInterface,
    SMSProviderInterface,
    SMSProviderPropertiesInterface,
    SMSProviderSettingsState
} from "../models/sms-providers";
import "./sms-providers.scss";

type SMSProviderPageInterface = IdentifiableComponentInterface;

const SMSProviders: FunctionComponent<SMSProviderPageInterface> = (
    props: SMSProviderPageInterface
): ReactElement => {

    const {
        ["data-componentid"]: componentId
    } = props;
    const featureConfig: FeatureConfigInterface = useSelector((state: AppState) => state.config.ui.features);

    const [ isOpenRevertConfigModal, setOpenRevertConfigModal ] = useState<boolean>(false);
    const { getLink } = useDocumentation();
    const { t } = useTranslation();
    const dispatch: Dispatch<any> = useDispatch();
    const [ isSubmitting, setIsSubmitting ] = useState<boolean>(false);
    const [ isDeleting, setIsDeleting ] = useState<boolean>(false);
    const [ endpointAuthType, setEndpointAuthType ] = useState<AuthType | null>(null);
    const [ isAuthenticationUpdateFormState, setIsAuthenticationUpdateFormState ] = useState<boolean>(false);
    const formStateRef: MutableRefObject<FormApi<Record<string, unknown>, Partial<Record<string, unknown>>> | null> =
        useRef<FormApi<Record<string, unknown>, Partial<Record<string, unknown>>> | null>(null);
    const defaultProviderParams: {
        [key: string]: SMSProviderInterface;
    } = {
        CustomSMSProvider: {
            key: "",
            name: SMSProviderConstants.SMS_PROVIDER_CONFIG_NAME,
            provider: "",
            providerURL: "",
            secret: "",
            sender: ""
        },
        TwilioSMSProvider: {
            name: SMSProviderConstants.SMS_PROVIDER_CONFIG_NAME,
            provider: SMSProviderConstants.TWILIO,
            twilioKey: "",
            twilioSecret: "",
            twilioSender: ""
        },
        VonageSMSProvider: {
            name: SMSProviderConstants.SMS_PROVIDER_CONFIG_NAME,
            provider: SMSProviderConstants.VONAGE,
            vonageKey: "",
            vonageSecret: "",
            vonageSender: ""
        }

    };
    const [ smsProviderSettings, setSmsProviderSettings ] = useState<SMSProviderSettingsState>({
        providerParams: defaultProviderParams,
        selectedProvider: null
    });

    const hasSMSProvidersUpdatePermission: boolean = useRequiredScopes(featureConfig?.smsProviders?.scopes?.update);
    const isPushProviderFeatureEnabled: boolean = featureConfig?.pushProviders?.enabled;

    const {
        data: originalSMSProviderConfig,
        isLoading: isSMSProviderConfigFetchRequestLoading,
        mutate: mutateSMSProviderConfig,
        error: smsProviderConfigFetchRequestError
    } = useSMSProviders();

    const [ isLoading, setIsLoading ] = useState(true);
    const [ isChoreoSMSOTPProvider, setChoreoSMSOTPProvider ] = useState<boolean>(false);
    const [ existingSMSProviders, setExistingSMSProviders ] = useState<string[]>([]);

    useEffect(() => {
        if (!isSMSProviderConfigFetchRequestLoading) {
            const existingSMSProviderNames: string[] = [];

            let isAlternateSMSOTPProvidersEnabled: boolean = false;

            originalSMSProviderConfig?.forEach((smsProvider: SMSProviderAPIResponseInterface) => {
                existingSMSProviderNames.push(smsProvider.provider + "SMSProvider");

                smsProvider.properties?.forEach((prop: { key: string, value: string }) => {
                    if (prop.key === "channel.type" && prop.value === "choreo") {
                        isAlternateSMSOTPProvidersEnabled = true;
                    }
                });
            });

            setChoreoSMSOTPProvider(isAlternateSMSOTPProvidersEnabled);

            setExistingSMSProviders(existingSMSProviderNames);
        }
    },[ isSMSProviderConfigFetchRequestLoading, originalSMSProviderConfig ]);

    useEffect(() => {
        if (!originalSMSProviderConfig) {
            return;
        }
        if (originalSMSProviderConfig instanceof IdentityAppsApiException || smsProviderConfigFetchRequestError) {
            handleRetrieveError();

            return;
        }
        let configuredProvider: string = SMSProviderConstants.TWILIO_SMS_PROVIDER;
        const providersObject: { [key: string]: SMSProviderInterface } =
            originalSMSProviderConfig.reduce(
                (acc: { [key: string]: SMSProviderInterface }, provider: SMSProviderAPIInterface) => {
                    if (provider.provider === SMSProviderConstants.TWILIO) {
                        configuredProvider = SMSProviderConstants.TWILIO_SMS_PROVIDER;
                    } else if (provider.provider === SMSProviderConstants.VONAGE) {
                        configuredProvider = SMSProviderConstants.VONAGE_SMS_PROVIDER;
                    } else {
                        configuredProvider = SMSProviderConstants.CUSTOM_SMS_PROVIDER;
                    }
                    const configuredSMSProvider: SMSProviderInterface = {
                        contentType: provider.contentType as ContentType,
                        headers: provider.properties.find(
                            (property: SMSProviderPropertiesInterface) => property.key === "http.headers")?.value,
                        httpMethod: provider.properties.find(
                            (property: SMSProviderPropertiesInterface) => property.key === "http.method")?.value,

                        name: provider.name,
                        payload: provider.properties.find(
                            (property: SMSProviderPropertiesInterface) => property.key === "body")?.value,
                        provider: provider.provider,
                        providerURL: provider?.providerURL
                    };

                    if (configuredProvider === SMSProviderConstants.TWILIO_SMS_PROVIDER) {
                        configuredSMSProvider.twilioKey = provider.key;
                        configuredSMSProvider.twilioSecret = provider.secret;
                        configuredSMSProvider.twilioSender = provider.sender;
                    } else if (configuredProvider === SMSProviderConstants.VONAGE_SMS_PROVIDER) {
                        configuredSMSProvider.vonageKey = provider.key;
                        configuredSMSProvider.vonageSecret = provider.secret;
                        configuredSMSProvider.vonageSender = provider.sender;
                    } else {
                        configuredSMSProvider.key = provider.key;
                        configuredSMSProvider.secret = provider.secret;
                        configuredSMSProvider.sender = provider.sender;

                        // Map authentication data
                        if (provider.authentication) {
                            configuredSMSProvider.authType = provider.authentication.type;
                            if (provider.authentication.properties) {
                                configuredSMSProvider.userName = provider.authentication.properties.username;
                                configuredSMSProvider.password = provider.authentication.properties.password;
                                configuredSMSProvider.clientId = provider.authentication.properties.clientId;
                                configuredSMSProvider.clientSecret = provider.authentication.properties.clientSecret;
                                configuredSMSProvider.tokenEndpoint = provider.authentication.properties.tokenEndpoint;
                                configuredSMSProvider.scopes = provider.authentication.properties.scopes;
                                configuredSMSProvider.header = provider.authentication.properties.header;
                                configuredSMSProvider.value = provider.authentication.properties.value;
                                configuredSMSProvider.accessToken = provider.authentication.properties.accessToken;
                            }
                        }
                    }
                    acc[configuredProvider] = configuredSMSProvider;

                    return acc;
                }, {});

        setSmsProviderSettings({
            providerParams: {
                ...smsProviderSettings.providerParams,
                ...providersObject
            },
            selectedProvider: configuredProvider
        });
        setIsLoading(false);

    }, [ originalSMSProviderConfig ]);

    /**
     * Displays the error banner when unable to fetch sms provider configuration.
     */
    const handleRetrieveError = (): void => {
        dispatch(
            addAlert({
                description: t("smsProviders:" +
                    "notifications.getConfiguration.error.description"),
                level: AlertLevels.ERROR,
                message: t("smsProviders:" +
                    "notifications.getConfiguration.error.message")
            })
        );
    };

    /**
     * Displays the sucess banner when sms provider configurations are deleted.
     */
    const handleDeleteSuccess = () => {
        dispatch(
            addAlert({
                description: t("smsProviders:" +
                    "notifications.deleteConfiguration.success.description"),
                level: AlertLevels.SUCCESS,
                message: t("smsProviders:" +
                    "notifications.deleteConfiguration.success.message")
            })
        );
    };

    const handleProviderChange = (selectedProvider: string) => {
        setSmsProviderSettings({ ...smsProviderSettings, selectedProvider });
    };

    const handleAuthenticationChange = (): void => {
        setIsAuthenticationUpdateFormState(true);
        const currentProvider: SMSProviderInterface =
            smsProviderSettings.providerParams[smsProviderSettings.selectedProvider];

        if (currentProvider?.authType) {
            setEndpointAuthType(currentProvider.authType);

            if (formStateRef.current) {
                formStateRef.current.change("authType", currentProvider.authType);

                if (currentProvider.authType === AuthType.BASIC) {
                    formStateRef.current.change("userName", currentProvider.userName);
                    formStateRef.current.change("password", null);
                } else if (currentProvider.authType === AuthType.CLIENT_CREDENTIAL) {
                    formStateRef.current.change("clientId", currentProvider.clientId);
                    formStateRef.current.change("tokenEndpoint", currentProvider.tokenEndpoint);
                    formStateRef.current.change("scopes", currentProvider.scopes);
                    formStateRef.current.change("clientSecret", null);
                } else if (currentProvider.authType === AuthType.PASSWORD_CREDENTIAL) {
                    formStateRef.current.change("clientId", currentProvider.clientId);
                    formStateRef.current.change("tokenEndpoint", currentProvider.tokenEndpoint);
                    formStateRef.current.change("scopes", currentProvider.scopes);
                    formStateRef.current.change("userName", currentProvider.userName);
                    formStateRef.current.change("clientSecret", null);
                    formStateRef.current.change("password", null);
                } else if (currentProvider.authType === AuthType.BEARER) {
                    formStateRef.current.change("accessToken", null);
                } else if (currentProvider.authType === AuthType.API_KEY) {
                    formStateRef.current.change("header", currentProvider.header);
                    formStateRef.current.change("value", null);
                }
            }
        }
    };

    const handleSubmit = async (values: SMSProviderInterface) => {
        setIsSubmitting(true);
        const { selectedProvider } = smsProviderSettings;

        const properties: SMSProviderPropertiesInterface[] = buildProperties(values);

        let provider: string;

        // If the selected provider is Twilio or Vonage, set the provider to the respective provider.
        // Else, set the provider to "Custom".
        switch (selectedProvider) {
            case SMSProviderConstants.TWILIO_SMS_PROVIDER:
                provider = SMSProviderConstants.TWILIO;

                break;
            case SMSProviderConstants.VONAGE_SMS_PROVIDER:
                provider = SMSProviderConstants.VONAGE;

                break;
            default:
                provider = SMSProviderConstants.CUSTOM;
        }
        const contentType: ContentType = values.contentType ?? ContentType.JSON;
        const submittingValues: SMSProviderAPIInterface = {
            contentType: contentType,
            key: selectedProvider === SMSProviderConstants.TWILIO_SMS_PROVIDER ?
                values?.twilioKey : selectedProvider === SMSProviderConstants.VONAGE_SMS_PROVIDER ?
                    values.vonageKey : null,
            properties: properties,
            provider: provider,
            secret: selectedProvider === SMSProviderConstants.TWILIO_SMS_PROVIDER ?
                values?.twilioSecret : selectedProvider === SMSProviderConstants.VONAGE_SMS_PROVIDER ?
                    values.vonageSecret : null,
            sender: selectedProvider === SMSProviderConstants.TWILIO_SMS_PROVIDER ?
                values?.twilioSender : selectedProvider === SMSProviderConstants.VONAGE_SMS_PROVIDER ?
                    values.vonageSender : values.sender
        };

        if (values.providerURL) {
            submittingValues.providerURL = values.providerURL;
        }

        // Add authentication data for Custom SMS Provider
        // For initial setup, or when the existing config has no authentication: always include it,
        // defaulting to NONE when no scheme is selected.
        // For updates of a config with authentication: only include if the auth box is explicitly expanded
        // (isAuthenticationUpdateFormState)
        const isInitialSetup: boolean = !existingSMSProviders.includes("CustomSMSProvider");
        const hasConfiguredAuthentication: boolean =
            !!smsProviderSettings?.providerParams[SMSProviderConstants.CUSTOM_SMS_PROVIDER]?.authType;
        const authType: AuthType = values.authType ?? AuthType.NONE;

        if (selectedProvider === SMSProviderConstants.CUSTOM_SMS_PROVIDER &&
            (isInitialSetup || isAuthenticationUpdateFormState || !hasConfiguredAuthentication)) {
            submittingValues.authentication = {
                properties: {},
                type: authType
            };

            if (authType === AuthType.NONE) {
                // No properties for NONE type
            } else if (authType === AuthType.BASIC) {
                submittingValues.authentication.properties.username = values.userName;
                submittingValues.authentication.properties.password = values.password;
            } else if (authType === AuthType.CLIENT_CREDENTIAL) {
                submittingValues.authentication.properties.clientId = values.clientId;
                submittingValues.authentication.properties.clientSecret = values.clientSecret;
                submittingValues.authentication.properties.tokenEndpoint = values.tokenEndpoint;
                submittingValues.authentication.properties.scopes = values.scopes;
            } else if (authType === AuthType.PASSWORD_CREDENTIAL) {
                submittingValues.authentication.properties.clientId = values.clientId;
                submittingValues.authentication.properties.clientSecret = values.clientSecret;
                submittingValues.authentication.properties.username = values.userName;
                submittingValues.authentication.properties.password = values.password;
                submittingValues.authentication.properties.tokenEndpoint = values.tokenEndpoint;
                submittingValues.authentication.properties.scopes = values.scopes;
            } else if (authType === AuthType.BEARER) {
                submittingValues.authentication.properties.accessToken = values.accessToken;
            } else if (authType === AuthType.API_KEY) {
                submittingValues.authentication.properties.header = values.header;
                submittingValues.authentication.properties.value = values.value;
            }
        }

        let handleSMSConfigValues: Promise<SMSProviderAPIResponseInterface>;

        if (isChoreoSMSOTPProvider) {
            try {
                await deleteSMSProviders();
            } catch (error: any) {
                const errorType : string = error.code === SMSProviderConstants
                    .SMS_NOTIFICATION_SENDER_DELETION_ERROR_ACTIVE_SUBS ? "activeSubs" :
                    ( error.code === SMSProviderConstants
                        .SMS_PROVIDER_CONFIG_UNABLE_TO_DISABLE_ERROR_CODE ? "connectedApps"
                        : "generic" );

                dispatch(addAlert({
                    description: t("extensions:develop.identityProviders.smsOTP.settings." +
                            `errorNotifications.smsPublisherDeletionError.${errorType}.description`),
                    level: AlertLevels.ERROR,
                    message: t("extensions:develop.identityProviders.smsOTP.settings." +
                            `errorNotifications.smsPublisherDeletionError.${errorType}.message`)
                }));

                return;
            }
            handleSMSConfigValues = createSMSProvider(submittingValues);
        } else {
            handleSMSConfigValues = existingSMSProviders.length >= 1
                ? updateSMSProvider(submittingValues)
                : createSMSProvider(submittingValues);
        }

        handleSMSConfigValues.then((updatedData: SMSProviderAPIInterface) => {
            const updatedSMSProvider: SMSProviderInterface = {
                authType: updatedData.authentication?.type as AuthType,
                contentType: updatedData.contentType as ContentType,
                headers: updatedData.properties.find(
                    (property: SMSProviderPropertiesInterface) => property.key === "http.headers")?.value,
                httpMethod: updatedData.properties.find(
                    (property: SMSProviderPropertiesInterface) => property.key === "http.method")?.value,
                key: updatedData.key,
                name: updatedData.name,
                payload: updatedData.properties.find(
                    (property: SMSProviderPropertiesInterface) => property.key === "body")?.value,
                provider: updatedData.provider,
                providerURL: updatedData.providerURL,
                secret: updatedData.secret,
                sender: updatedData.sender
            };
            const updatedParams: { [key: string]: SMSProviderInterface } =
                        { ...defaultProviderParams, [selectedProvider as string]: updatedSMSProvider };

            setSmsProviderSettings({ ...smsProviderSettings, providerParams: updatedParams });
            dispatch(
                addAlert({
                    description: t("smsProviders:" +
                        "notifications.updateConfiguration.success.description"),
                    level: AlertLevels.SUCCESS,
                    message: t("smsProviders:" +
                        "notifications.updateConfiguration.success.message")
                })
            );
            setIsSubmitting(false);
            setExistingSMSProviders([ provider + "SMSProvider" ]);
            setIsAuthenticationUpdateFormState(false);
        })
            .catch(() => {
                dispatch(
                    addAlert({
                        description: t("smsProviders:" +
                            "notifications.updateConfiguration.error.description"),
                        level: AlertLevels.ERROR,
                        message: t("smsProviders:" +
                            "notifications.updateConfiguration.error.message")
                    })
                );
            }).finally(() => {
                setIsSubmitting(false);
                mutateSMSProviderConfig();
            });
    };

    const buildProperties = (values: SMSProviderInterface) => {
        const properties: SMSProviderPropertiesInterface[] = [];

        if (values.payload) {
            properties.push({ key: "body", value: values.payload });
        }
        if (values.headers) {
            properties.push({ key: "http.headers", value: values.headers });
        }
        if (values.httpMethod) {
            properties.push({ key: "http.method", value: values.httpMethod });
        }

        return properties;
    };

    const validateForm = (
        values: SMSProviderInterface
    ): SMSProviderConfigFormErrorValidationsInterface => {
        const error: SMSProviderConfigFormErrorValidationsInterface = {
            contentType: undefined,
            key: undefined,
            payload: undefined,
            provider: undefined,
            providerURL: undefined,
            secret: undefined,
            sender: undefined,
            twilioKey: undefined,
            twilioSecret: undefined,
            twilioSender: undefined,
            vonageKey: undefined,
            vonageSecret: undefined,
            vonageSender: undefined
        };

        if (smsProviderSettings.selectedProvider === "TwilioSMSProvider") {
            if (!values?.twilioKey) {
                error.twilioKey = t(
                    "smsProviders:form.twilio.validations.required"
                );
            }
            if (!values?.twilioSecret) {
                error.twilioSecret = t(
                    "smsProviders:form.twilio.validations.required"
                );
            }
            if (!values?.twilioSender) {
                error.twilioSender = t(
                    "smsProviders:form.twilio.validations.required"
                );
            }
        } else if (smsProviderSettings.selectedProvider === "VonageSMSProvider") {
            if (!values?.vonageKey) {
                error.vonageKey = t(
                    "smsProviders:form.vonage.validations.required"
                );
            }
            if (!values?.vonageSecret) {
                error.vonageSecret = t(
                    "smsProviders:form.vonage.validations.required"
                );
            }
            if (!values?.vonageSender) {
                error.vonageSender = t(
                    "smsProviders:form.vonage.validations.required"
                );
            }
        } else {
            if (!values?.providerURL) {
                error.providerURL = t(
                    "smsProviders:form.custom.validations.required"
                );
            }
            if (!values?.contentType) {
                error.contentType = t(
                    "smsProviders:form.custom.validations.required"
                );
            }
            if (!values?.payload) {
                error.payload = t(
                    "smsProviders:form.custom.validations.required"
                );
            }

            // Validate authentication fields
            // When authentication box is expanded (isAuthenticationUpdateFormState=true),
            // secrets are always required since backend doesn't return existing secrets
            const hasExistingConfig: boolean = existingSMSProviders.includes("CustomSMSProvider");
            const hasConfiguredAuthentication: boolean =
                !!smsProviderSettings?.providerParams[SMSProviderConstants.CUSTOM_SMS_PROVIDER]?.authType;
            const requireSecrets: boolean = !hasExistingConfig || isAuthenticationUpdateFormState ||
                !hasConfiguredAuthentication;

            if (values?.authType === AuthType.NONE) {
                // No validation needed for NONE type
            } else if (values?.authType === AuthType.BASIC) {
                if (!values?.userName) {
                    error.userName = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
                if (!values?.password && requireSecrets) {
                    error.password = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
            } else if (values?.authType === AuthType.CLIENT_CREDENTIAL) {
                if (!values?.clientId) {
                    error.clientId = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
                if (!values?.clientSecret && requireSecrets) {
                    error.clientSecret = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
                if (!values?.tokenEndpoint) {
                    error.tokenEndpoint = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
            } else if (values?.authType === AuthType.PASSWORD_CREDENTIAL) {
                if (!values?.clientId) {
                    error.clientId = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
                if (!values?.clientSecret && requireSecrets) {
                    error.clientSecret = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
                if (!values?.userName) {
                    error.userName = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
                if (!values?.password && requireSecrets) {
                    error.password = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
                if (!values?.tokenEndpoint) {
                    error.tokenEndpoint = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
            } else if (values?.authType === AuthType.BEARER) {
                if (!values?.accessToken && requireSecrets) {
                    error.accessToken = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
            } else if (values?.authType === AuthType.API_KEY) {
                if (!values?.header) {
                    error.header = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
                if (!values?.value && requireSecrets) {
                    error.value = t(
                        "smsProviders:form.custom.validations.required"
                    );
                }
            }
        }

        return error;
    };

    const handleConfigurationDelete = async (): Promise<boolean> => {
        setIsDeleting(true);

        return deleteSMSProviders()
            .then(() => {
                handleDeleteSuccess();
                setSmsProviderSettings({ providerParams: {},
                    selectedProvider: SMSProviderConstants.TWILIO_SMS_PROVIDER });
                mutateSMSProviderConfig();

                return true;
            })
            .catch((e: IdentityAppsApiException) => {
                handleDeleteError(e);

                return false;
            }).finally(() => {
                setIsDeleting(false);
            });
    };


    const handleDeleteError = (error?: IdentityAppsApiException) => {
        let errorMessage: string = t("smsProviders:" +
        "notifications.deleteConfiguration.error.message");

        let errorDescription: string = t("smsProviders:" +
        "notifications.deleteConfiguration.error.description");

        // If the SMS provider is being used by SMS OTP connection and it is
        // configured for one or more applications
        if (error?.response?.data?.code === SMSProviderConstants.SMS_PROVIDER_CONFIG_UNABLE_TO_DISABLE_ERROR_CODE) {
            errorMessage = error?.response?.data?.message;
            errorDescription = error?.response?.data?.description;
        }

        dispatch(
            addAlert({
                description: errorDescription,
                level: AlertLevels.ERROR,
                message: errorMessage
            })
        );
    };

    const handleBackButtonClick = () => {
        history.push(`${AppConstants.getPaths().get(
            isPushProviderFeatureEnabled ?
                "NOTIFICATION_CHANNELS" : "EMAIL_AND_SMS")}`);
    };

    return (
        <PageLayout
            title={ t("smsProviders:heading") }
            pageTitle={ t("smsProviders:heading") }
            description={ (
                <div style={ { whiteSpace: "pre-line" } }>
                    {
                        t("smsProviders:subHeading")
                    }
                    <DocumentationLink
                        link={ getLink("develop.smsProviders.learnMore") }
                    >
                        { t("common:learnMore") }
                    </DocumentationLink>
                </div>
            ) }
            bottomMargin={ false }
            contentTopMargin={ false }
            pageHeaderMaxWidth={ true }
            backButton={ {
                onClick: handleBackButtonClick,
                text: isPushProviderFeatureEnabled
                    ? t("smsProviders:goBack")
                    : t("extensions:develop.emailAndSms.goBack")
            } }
            data-componentid={ `${componentId}-form-layout` }
        >
            { isSMSProviderConfigFetchRequestLoading || isDeleting || isLoading ? (
                <div data-componentid={ `${componentId}-form-loading` }>
                    {
                        [ ...Array(3) ].map((key: number) => {
                            return (
                                <Placeholder key={ key }>
                                    <Placeholder.Line length="very short" />
                                    <div>
                                        <Placeholder.Line length="long" />
                                        <Placeholder.Line length="medium" />
                                    </div>
                                </Placeholder>
                            );
                        })
                    }
                </div>
            ) : (
                <Grid className={ "mt-2" } >
                    <Grid.Row columns={ 1 }>
                        <Grid.Column>
                            <FinalForm
                                onSubmit={ handleSubmit }
                                validate={ validateForm }
                                initialValues={
                                    smsProviderSettings?.selectedProvider && !isChoreoSMSOTPProvider
                                        ? smsProviderSettings
                                            ?.providerParams[smsProviderSettings?.selectedProvider]
                                        :  {}
                                }
                                render={ ({ handleSubmit, form }: FormRenderProps) => {
                                    formStateRef.current = form;

                                    return (
                                        <form className="sms-provider-config-form" onSubmit={ handleSubmit } noValidate>
                                            <div className="card-list">
                                                <Grid>
                                                    <Grid.Row columns={ 3 }>
                                                        { providerCards.map(
                                                            (provider: SMSProviderCardInterface) => {
                                                                // Get the provider name in lower case to use as the
                                                                // data-componentid.
                                                                const smsProviderName: string =
                                                                    provider?.name?.toLocaleLowerCase();

                                                                return (<Grid.Column key={ provider?.id }>
                                                                    <InfoCard
                                                                        fluid
                                                                        data-componentid={
                                                                            `${smsProviderName}-sms-provider-info-card`
                                                                        }
                                                                        image={ provider.icon }
                                                                        imageSize="x30"
                                                                        header={
                                                                            provider.name
                                                                        }
                                                                        className={
                                                                            smsProviderSettings?.selectedProvider ===
                                                                            provider?.key
                                                                                ? "sms-provider-info-card selected"
                                                                                : "sms-provider-info-card"
                                                                        }
                                                                        key={ provider.id }
                                                                        onClick={ () =>
                                                                            handleProviderChange(provider?.key)
                                                                        }
                                                                        showSetupGuideButton={ false }
                                                                        showCardAction={ false }
                                                                    />
                                                                </Grid.Column>);
                                                            })
                                                        }
                                                    </Grid.Row>
                                                </Grid>
                                            </div>

                                            { smsProviderSettings?.selectedProvider ===
                                                            SMSProviderConstants.CUSTOM_SMS_PROVIDER && (

                                                <CustomSMSProvider
                                                    isLoading={ isSubmitting }
                                                    isReadOnly={ !hasSMSProvidersUpdatePermission }
                                                    onSubmit={ handleSubmit }
                                                    data-componentid={ "custom-sms-provider" }
                                                    hasExistingConfig={
                                                        existingSMSProviders.includes("CustomSMSProvider")
                                                    }
                                                    currentAuthType={
                                                        smsProviderSettings?.providerParams[
                                                            SMSProviderConstants.CUSTOM_SMS_PROVIDER
                                                        ]?.authType
                                                    }
                                                    endpointAuthType={ endpointAuthType }
                                                    setEndpointAuthType={ setEndpointAuthType }
                                                    isAuthenticationUpdateFormState={
                                                        isAuthenticationUpdateFormState
                                                    }
                                                    setIsAuthenticationUpdateFormState={
                                                        setIsAuthenticationUpdateFormState
                                                    }
                                                    formState={ formStateRef }
                                                    onAuthenticationChange={ handleAuthenticationChange }
                                                />

                                            ) }
                                            { smsProviderSettings?.selectedProvider ===
                                                            SMSProviderConstants.TWILIO_SMS_PROVIDER && (
                                                <TwilioSMSProvider
                                                    isLoading={ isSubmitting }
                                                    isReadOnly={ !hasSMSProvidersUpdatePermission }
                                                    onSubmit={ handleSubmit }
                                                    data-componentid={ "twilio-sms-provider" }
                                                />
                                            ) }
                                            { smsProviderSettings?.selectedProvider ===
                                                            SMSProviderConstants.VONAGE_SMS_PROVIDER && (
                                                <VonageSMSProvider
                                                    isLoading={ isSubmitting }
                                                    isReadOnly={ !hasSMSProvidersUpdatePermission }
                                                    onSubmit={ handleSubmit }
                                                    data-componentid={ "vonage-sms-provider" }
                                                />
                                            ) }


                                        </form>
                                    );
                                } }
                            />
                        </Grid.Column>
                    </Grid.Row>
                </Grid>
            ) }
            {
                !isLoading && !isSMSProviderConfigFetchRequestLoading && (
                    <Show
                        when={ featureConfig?.notificationChannels?.scopes?.delete }
                    >
                        <Divider hidden />
                        <DangerZoneGroup
                            sectionHeader={ t("smsProviders:dangerZoneGroup" +
                                ".header") }
                        >
                            <DangerZone
                                data-componentid={ `${componentId}-revert-sms-provider-config` }
                                actionTitle={ t("smsProviders:dangerZoneGroup" +
                                    ".revertConfig.actionTitle") }
                                header={ t("smsProviders:dangerZoneGroup" +
                                    ".revertConfig.heading") }
                                subheader={ t("smsProviders:dangerZoneGroup" +
                                    ".revertConfig.subHeading") }
                                onActionClick={ (): void => {
                                    setOpenRevertConfigModal(true);
                                } }
                            />
                        </DangerZoneGroup>
                        <ConfirmationModal
                            primaryActionLoading={ isSubmitting }
                            data-componentid={ `${ componentId}-revert-confirmation-modal` }
                            onClose={ (): void => setOpenRevertConfigModal(false) }
                            type="negative"
                            open={ isOpenRevertConfigModal }
                            assertionHint={ t("smsProviders:confirmationModal" +
                                ".assertionHint") }
                            assertionType="checkbox"
                            primaryAction={ t("common:confirm") }
                            secondaryAction={ t("common:cancel") }
                            onSecondaryActionClick={ (): void => setOpenRevertConfigModal(false) }
                            onPrimaryActionClick={ (): void => {
                                setIsSubmitting(true);
                                handleConfigurationDelete().finally(() => {
                                    setIsSubmitting(false);
                                    setOpenRevertConfigModal(false);
                                    setExistingSMSProviders([]);
                                });

                            } }
                            closeOnDimmerClick={ false }
                        >
                            <ConfirmationModal.Header
                                data-componentid={ `${componentId}-revert-confirmation-modal-header` }
                            >
                                { t("smsProviders:confirmationModal.header") }
                            </ConfirmationModal.Header>
                            <ConfirmationModal.Message
                                data-componentid={
                                    `${componentId}revert-confirmation-modal-message`
                                }
                                attached
                                negative
                            >
                                { t("smsProviders:confirmationModal.message") }
                            </ConfirmationModal.Message>
                            <ConfirmationModal.Content>
                                { t("smsProviders:confirmationModal.content") }
                            </ConfirmationModal.Content>
                        </ConfirmationModal>
                    </Show>
                ) }
        </PageLayout>
    );
};

/**
 * Default props for the component.
 */
SMSProviders.defaultProps = {
    "data-componentid": "sms-provider-page"
};

/**
 * A default export was added to support React.lazy.
 * TODO: Change this to a named export once react starts supporting named exports for code splitting.
 * @see {@link https://reactjs.org/docs/code-splitting.html#reactlazy}
 */
export default SMSProviders;
