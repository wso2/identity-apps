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

import { ConnectionUIConstants } from "@wso2is/admin.connections.v1/constants/connection-ui-constants";
import { LocalAuthenticatorConstants } from "@wso2is/admin.connections.v1/constants/local-authenticator-constants";
import { updateFidoConfigs, useFIDOConnectorConfigs } from "../../../api/fido-configs";
import { useGetCurrentOrganizationType } from "@wso2is/admin.organizations.v1/hooks/use-get-organization-type";
import { IdentityAppsApiException } from "@wso2is/core/exceptions";
import { AlertLevels } from "@wso2is/core/models";
import { addAlert } from "@wso2is/core/store";
import { Field, Form } from "@wso2is/forms";
import {
    ConfirmationModal,
    DocumentationLink,
    Message,
    URLInput,
    useDocumentation
} from "@wso2is/react-components";
import classNames from "classnames";
import isBoolean from "lodash-es/isBoolean";
import isEmpty from "lodash-es/isEmpty";
import { FormApi } from "final-form";
import React, {
    FunctionComponent,
    MutableRefObject,
    ReactElement,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";
import { Trans, useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { Dispatch } from "redux";
import {
    CommonAuthenticatorFormFieldMetaInterface,
    CommonAuthenticatorFormInitialValuesInterface,
    CommonAuthenticatorFormPropertyInterface,
    CommonPluggableComponentPropertyInterface,
    FIDOAuthenticatorFormFieldsInterface,
    FIDOAuthenticatorFormInitialValuesInterface,
    FIDOAuthenticatorFormPropsInterface,
    FIDOConfigsInterface,
    FIDOConnectorConfigsAttributeInterface
} from "../../../models";
import "./fido-authenticator-form.scss";

const FORM_ID: string = "fido-authenticator-form";

/**
 * FIDO Authenticator Form.
 *
 * @param props - Props injected to the component.
 * @returns Functional component.
 */
export const FIDOAuthenticatorForm: FunctionComponent<FIDOAuthenticatorFormPropsInterface> = (
    props: FIDOAuthenticatorFormPropsInterface
): ReactElement => {

    const {
        metadata,
        initialValues: originalInitialValues,
        onSubmit,
        readOnly,
        isSubmitting,
        [ "data-componentid" ]: testId
    } = props;

    const dispatch: Dispatch = useDispatch();

    const { t } = useTranslation();

    const { getLink } = useDocumentation();
    const { isSubOrganization } = useGetCurrentOrganizationType();

    const [ initialValues, setInitialValues ] = useState<FIDOAuthenticatorFormInitialValuesInterface>(undefined);
    const [
        isPasskeyProgressiveEnrollmentEnabled,
        setIsPasskeyProgressiveEnrollmentEnabled
    ] = useState<boolean>(undefined);
    const [ isPasskeyReEnrollmentEnabled, setIsPasskeyReEnrollmentEnabled ] = useState<boolean>(false);
    const [ isReEnrollmentSupported, setIsReEnrollmentSupported ] = useState<boolean>(false);
    const [ showReEnrollmentConfirmation, setShowReEnrollmentConfirmation ] = useState<boolean>(false);
    const formState: MutableRefObject<FormApi> = useRef<FormApi>(null);
    const [ isReadOnly ] = useState<boolean>(isSubOrganization() || readOnly);
    const [ isFIDOConfigsSubmitting, setIsFIDOConfigsSubmitting ] = useState<boolean>(false);
    const [ FIDOTrustedOrigins, setFIDOTrustedOrigins ] = useState<string>("");

    const {
        data: fidoConnectorConfigs,
        isLoading: fidoConnectorConfigFetchRequestIsLoading,
        error: fidoConnectorConfigFetchError,
        mutate: mutateFIDOConnectorConfigs
    } = useFIDOConnectorConfigs(!isSubOrganization());

    /**
     * Retrieve the list of FIDO trusted origins from the FIDO connector configuration response.
     */
    const initialFIDOTrustedOriginsList: string = useMemo(() => {
        if (fidoConnectorConfigFetchRequestIsLoading) {
            return "";
        }

        if (fidoConnectorConfigs?.attributes
            && Array.isArray(fidoConnectorConfigs?.attributes)
            && fidoConnectorConfigs?.attributes?.length > 0) {
            const trustedOriginsAttribute: FIDOConnectorConfigsAttributeInterface = fidoConnectorConfigs?.attributes
                ?.find(
                    (attribute: FIDOConnectorConfigsAttributeInterface) =>
                        attribute?.key === LocalAuthenticatorConstants.FIDO_TRUSTED_ORIGINS_ATTRIBUTE_KEY
                );

            if (trustedOriginsAttribute) {
                setFIDOTrustedOrigins(trustedOriginsAttribute?.value);

                return trustedOriginsAttribute?.value;
            }
        }

        return "";
    }, [ fidoConnectorConfigs ]);

    /**
     * Handle errors that occur during the FIDO connector config fetch request.
     */
    useEffect(() => {
        if (!fidoConnectorConfigFetchError) {
            return;
        }

        if (fidoConnectorConfigFetchError?.response?.data?.code ===
            ConnectionUIConstants.ERROR_CODES.FIDO_CONNECTOR_CONFIGS_NOT_CONFIGURED_ERROR_CODE) {
            return;
        }

        if (fidoConnectorConfigFetchError?.response?.data?.description) {
            dispatch(addAlert({
                description: fidoConnectorConfigFetchError?.response?.data?.description,
                level: AlertLevels.ERROR,
                message: t("authenticationProvider:notifications.getFIDOConnectorConfigs.error.message")
            }));

            return;
        }

        dispatch(addAlert({
            description: t("authenticationProvider:notifications." +
                "getFIDOConnectorConfigs.genericError.description"),
            level: AlertLevels.ERROR,
            message: t("authenticationProvider:notifications." +
                "getFIDOConnectorConfigs.genericError.message")
        }));
    }, [ fidoConnectorConfigFetchError ]);

    /**
     * Flattens and resolved form initial values and field metadata.
     */
    useEffect(() => {

        if (isEmpty(originalInitialValues?.properties)) {
            return;
        }

        let resolvedFormFields: FIDOAuthenticatorFormFieldsInterface = null;
        let resolvedInitialValues: FIDOAuthenticatorFormInitialValuesInterface = null;

        originalInitialValues?.properties?.map((value: CommonAuthenticatorFormPropertyInterface) => {
            const meta: CommonAuthenticatorFormFieldMetaInterface = metadata?.properties
                .find((meta: CommonAuthenticatorFormFieldMetaInterface) => meta.key === value.key);

            const moderatedName: string = value.name.replace(/\./g, "_");

            resolvedFormFields = {
                ...resolvedFormFields,
                [moderatedName]: {
                    meta,
                    value: value?.value === "true"
                }
            };

            resolvedInitialValues = {
                ...resolvedInitialValues,
                [moderatedName]: ( value.value === "true" || value.value === "false" )
                    ? JSON.parse(value.value)
                    : value.value
            };

        });

        setInitialValues(resolvedInitialValues);
        setIsPasskeyProgressiveEnrollmentEnabled(resolvedInitialValues.FIDO_EnablePasskeyProgressiveEnrollment);
        // Shown only when the server exposes the setting, so older servers are not sent an unknown property.
        setIsReEnrollmentSupported(resolvedInitialValues.FIDO_EnablePasskeyReEnrollment !== undefined);
        setIsPasskeyReEnrollmentEnabled(resolvedInitialValues.FIDO_EnablePasskeyReEnrollment === true);
    }, [ originalInitialValues ]);

    /**
     * Closes the re-enrollment confirmation without enabling re-enrollment.
     */
    const cancelReEnrollmentConfirmation = (): void => {
        formState.current?.change("FIDO_EnablePasskeyReEnrollment", false);
        setIsPasskeyReEnrollmentEnabled(false);
        setShowReEnrollmentConfirmation(false);
    };

    /**
     * Update FIDO connector configs.
     */
    const updateFIDOConnectorConfigs = () => {
        setIsFIDOConfigsSubmitting(true);

        const payload: FIDOConfigsInterface = {
            attributes: [
                {
                    key: LocalAuthenticatorConstants.FIDO_TRUSTED_ORIGINS_ATTRIBUTE_KEY,
                    value: FIDOTrustedOrigins
                }
            ],
            name: LocalAuthenticatorConstants.FIDO_CONNECTOR_CONFIG_NAME
        };

        updateFidoConfigs(payload)
            .then(() => {
                dispatch(addAlert({
                    description: t("authenticationProvider:" +
                        "notifications.updateFIDOConnectorConfigs." +
                        "success.description"),
                    level: AlertLevels.SUCCESS,
                    message: t("authenticationProvider:notifications." +
                        "updateFIDOConnectorConfigs.success.message")
                }));

                mutateFIDOConnectorConfigs();
            })
            .catch((error: IdentityAppsApiException) => {
                if (error?.response?.data?.description) {
                    dispatch(addAlert({
                        description: t("authenticationProvider:" +
                            "notifications.updateFIDOConnectorConfigs." +
                            "error.description", { description: error.response.data.description }),
                        level: AlertLevels.ERROR,
                        message: t("authenticationProvider:notifications." +
                            "updateFIDOConnectorConfigs.error.message")
                    }));

                    return;
                }

                dispatch(addAlert({
                    description: t("authenticationProvider:" +
                        "notifications.updateFIDOConnectorConfigs." +
                        "genericError.description"),
                    level: AlertLevels.ERROR,
                    message: t("authenticationProvider:" +
                        "notifications.updateFIDOConnectorConfigs." +
                        "genericError.message")
                }));
            })
            .finally(() => setIsFIDOConfigsSubmitting(false));
    };

    /**
     * Prepare form values for submitting.
     *
     * @param values - Form values.
     * @returns Sanitized form values.
     */
    const getUpdatedConfigurations = (values: FIDOAuthenticatorFormInitialValuesInterface)
        : CommonAuthenticatorFormInitialValuesInterface => {

        if (initialFIDOTrustedOriginsList !== FIDOTrustedOrigins) {
            updateFIDOConnectorConfigs();
        }

        const properties: CommonPluggableComponentPropertyInterface[] = [];

        // Re-enrollment needs progressive enrollment, so it is turned off together with it.
        const resolvedValues: FIDOAuthenticatorFormInitialValuesInterface =
            isReEnrollmentSupported && !values.FIDO_EnablePasskeyProgressiveEnrollment
                ? { ...values, FIDO_EnablePasskeyReEnrollment: false }
                : values;

        for (const [ name, value ] of Object.entries(resolvedValues)) {
            if (name) {
                if (name === LocalAuthenticatorConstants.FIDO_TRUSTED_ORIGINS_ATTRIBUTE_KEY) {
                    continue;
                }

                const moderatedName: string = name.replace(/_/g, ".");

                properties.push({
                    name: moderatedName,
                    value: isBoolean(value) ? value.toString() : value
                });
            }
        }

        return {
            ...originalInitialValues,
            properties
        };
    };

    return (
        <Form
            id={ FORM_ID }
            uncontrolledForm={ false }
            onSubmit={ (values: FIDOAuthenticatorFormInitialValuesInterface) => {
                onSubmit(getUpdatedConfigurations(values as FIDOAuthenticatorFormInitialValuesInterface));
            } }
            initialValues={ initialValues }
            formState={ formState }
        >
            {
                isPasskeyProgressiveEnrollmentEnabled ? (
                    <div
                        style={ { animationDuration: "350ms" } }
                        className={ classNames("ui image warning scale transition", {
                            "hidden animating out": !isPasskeyProgressiveEnrollmentEnabled,
                            "visible animating in": isPasskeyProgressiveEnrollmentEnabled
                        }) }
                    >
                        <Message
                            type="info"
                            content={
                                (<>
                                    {
                                        t("applications:edit.sections" +
                                        ".signOnMethod.sections.landing.flowBuilder." +
                                        "types.passkey.info.progressiveEnrollmentEnabled")
                                    }
                                    <p>
                                        <Trans
                                            i18nKey={
                                                t("applications:edit.sections" +
                                                ".signOnMethod.sections.landing.flowBuilder.types.passkey." +
                                                "info.progressiveEnrollmentEnabledCheckbox")
                                            }
                                        >
                                            <strong>Note : </strong> When setting the Passkey in the <strong>first
                                            step</strong>, users need to add an adaptive script. Use the <strong>
                                            Passkeys Progressive Enrollment</strong> template in the <strong>
                                            Sign-In-Method</strong> tab of the application.
                                        </Trans>
                                        <DocumentationLink
                                            link={ getLink("develop.applications.editApplication.signInMethod.fido") }
                                            showEmptyLink={ false }
                                        >
                                            { t("common:learnMore") }
                                        </DocumentationLink>
                                    </p>
                                </>)
                            }
                        />
                    </div>
                ): null
            }
            <Field.Checkbox
                ariaLabel="Allow passkey progressive enrollment"
                name="FIDO_EnablePasskeyProgressiveEnrollment"
                label={
                    t("authenticationProvider:forms.authenticatorSettings" +
                        ".fido2.allowProgressiveEnrollment.label")
                }
                hint={
                    t("authenticationProvider:forms.authenticatorSettings" +
                        ".fido2.allowProgressiveEnrollment.hint")
                }
                readOnly={ isReadOnly }
                width={ 12 }
                data-testid={ `${ testId }-enable-passkey-progressive-enrollment` }
                listen={ (value: boolean) => {
                    setIsPasskeyProgressiveEnrollmentEnabled(value);
                    if (!value && isReEnrollmentSupported) {
                        // Hidden with progressive enrollment, and unticked so it is off when shown again.
                        formState.current?.change("FIDO_EnablePasskeyReEnrollment", false);
                        setIsPasskeyReEnrollmentEnabled(false);
                    }
                } }
            />
            {
                isReEnrollmentSupported && isPasskeyProgressiveEnrollmentEnabled && (
                    <Field.Checkbox
                        className="fido-authenticator-nested-setting"
                        ariaLabel="Allow passkey re-enrollment"
                        name="FIDO_EnablePasskeyReEnrollment"
                        label={
                            t("authenticationProvider:forms.authenticatorSettings" +
                                ".fido2.allowReEnrollment.label")
                        }
                        hint={
                            t("authenticationProvider:forms.authenticatorSettings" +
                                ".fido2.allowReEnrollment.hint")
                        }
                        readOnly={ isReadOnly }
                        width={ 12 }
                        data-testid={ `${ testId }-enable-passkey-re-enrollment` }
                        listen={ (value: boolean) => {
                            if (value) {
                                // Enabling is security-sensitive: revert the tick and ask for confirmation.
                                // The checkbox is ticked again only after the admin confirms. The form applies the
                                // tick after this listener runs, so the revert is done after that.
                                setTimeout(() => formState.current?.change("FIDO_EnablePasskeyReEnrollment", false));
                                setShowReEnrollmentConfirmation(true);
                            } else {
                                setIsPasskeyReEnrollmentEnabled(false);
                            }
                        } }
                    />
                )
            }
            {
                isReEnrollmentSupported && isPasskeyProgressiveEnrollmentEnabled && isPasskeyReEnrollmentEnabled && (
                    <Message
                        type="warning"
                        className="fido-authenticator-nested-setting"
                        data-componentid={ `${ testId }-passkey-re-enrollment-warning` }
                        content={
                            t("authenticationProvider:forms.authenticatorSettings" +
                                ".fido2.allowReEnrollment.warning")
                        }
                    />
                )
            }
            <Field.Checkbox
                ariaLabel="Allow passkey usernameless authentication"
                name="FIDO_EnableUsernamelessAuthentication"
                label={
                    t("authenticationProvider:forms.authenticatorSettings" +
                        ".fido2.allowUsernamelessAuthentication.label")
                }
                hint={
                    t("authenticationProvider:forms.authenticatorSettings" +
                        ".fido2.allowUsernamelessAuthentication.hint")
                }
                readOnly={ isReadOnly }
                width={ 12 }
                data-testid={ `${ testId }-enable-passkey-usernameless-authentication` }
            />
            {
                !isSubOrganization() &&
                (<URLInput
                    urlState={ FIDOTrustedOrigins }
                    setURLState={ (urls: string) => {
                        if (urls !== undefined) {
                            setFIDOTrustedOrigins(urls);
                        }
                    } }
                    labelName={
                        t("authenticationProvider:forms." +
                            "authenticatorSettings.fido2.trustedOrigins.label")
                    }
                    placeholder={
                        t("authenticationProvider:forms." +
                            "authenticatorSettings.fido2.trustedOrigins.placeholder")
                    }
                    validationErrorMsg={
                        t("authenticationProvider:forms." +
                            "authenticatorSettings.fido2.trustedOrigins.validations.invalid")
                    }
                    computerWidth={ 10 }
                    hint={
                        t("authenticationProvider:forms." +
                        "authenticatorSettings.fido2.trustedOrigins.hint")
                    }
                    addURLTooltip={ t("common:addURL") }
                    duplicateURLErrorMessage={ t("common:duplicateURLError") }
                    data-testid={ `${ testId }-fido-trusted-origin-input` }
                    required = { false }
                    showPredictions={ false }
                    isAllowEnabled={ false }
                    skipValidation
                    readOnly={ isReadOnly }
                />)
            }
            <Field.Button
                form={ FORM_ID }
                size="small"
                buttonType="primary_btn"
                ariaLabel="FIDO authenticator update button"
                name="update-button"
                data-testid={ `${ testId }-submit-button` }
                disabled={ isSubmitting || isFIDOConfigsSubmitting }
                loading={ isSubmitting || isFIDOConfigsSubmitting }
                label={ t("common:update") }
                hidden={ isReadOnly }
            />
            {
                showReEnrollmentConfirmation && (
                    <ConfirmationModal
                        type="warning"
                        open={ showReEnrollmentConfirmation }
                        assertionType="checkbox"
                        assertionHint={
                            t("authenticationProvider:confirmations.enablePasskeyReEnrollment.assertionHint")
                        }
                        primaryAction={ t("common:confirm") }
                        secondaryAction={ t("common:cancel") }
                        onClose={ (): void => cancelReEnrollmentConfirmation() }
                        onSecondaryActionClick={ (): void => cancelReEnrollmentConfirmation() }
                        onPrimaryActionClick={ (): void => {
                            formState.current?.change("FIDO_EnablePasskeyReEnrollment", true);
                            setIsPasskeyReEnrollmentEnabled(true);
                            setShowReEnrollmentConfirmation(false);
                        } }
                        closeOnDimmerClick={ false }
                        data-testid={ `${ testId }-passkey-re-enrollment-confirmation` }
                    >
                        <ConfirmationModal.Header
                            data-testid={ `${ testId }-passkey-re-enrollment-confirmation-header` }
                        >
                            { t("authenticationProvider:confirmations.enablePasskeyReEnrollment.header") }
                        </ConfirmationModal.Header>
                        <ConfirmationModal.Message
                            attached
                            warning
                            data-testid={ `${ testId }-passkey-re-enrollment-confirmation-message` }
                        >
                            { t("authenticationProvider:confirmations.enablePasskeyReEnrollment.message") }
                        </ConfirmationModal.Message>
                        <ConfirmationModal.Content
                            data-testid={ `${ testId }-passkey-re-enrollment-confirmation-content` }
                        >
                            { t("authenticationProvider:confirmations.enablePasskeyReEnrollment.content") }
                        </ConfirmationModal.Content>
                    </ConfirmationModal>
                )
            }
        </Form>
    );
};

/**
 * Default props for the component.
 */
FIDOAuthenticatorForm.defaultProps = {
    "data-componentid": "fido-authenticator-form",
    enableSubmitButton: true
};
