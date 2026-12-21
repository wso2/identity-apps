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

export interface flowsNS {
    page: {
        title: string;
        description: string;
    };
    askPassword: {
        banner: {
            description: string;
            title: string;
        };
        flowDisplayName: string;
        steps: {
            end: {
                description: string;
                flowCompletionNotification: {
                    label: string;
                    hint: string;
                };
                autoLogin: {
                    label: string;
                    hint: string;
                };
            };
        };
    };
    core: {
        autoSave: {
            savingInProgress: string;
        };
        breadcrumb: string;
        workflowAlert: {
            description: string;
            navigation: string;
            title: string;
        };
        elements: {
            richText: {
                linkEditor: {
                    placeholder: string;
                    predefinedUrls: {
                        applicationAccessUrl: string;
                        callbackOrApplicationAccessUrl: string;
                        customUrl: string;
                        supportEmail: string;
                        privacyPolicyUrl: string;
                        termsOfUseUrl: string;
                    };
                    urlTypeLabel: string;
                    linkTargetLabel: string;
                    linkTargetHint: string;
                    newTabHint: string;
                    sameTabHint: string;
                };
                placeholder: string;
            };
            preferenceManagement: {
                emptyState: string;
            };
            policyConsent: {
                emptyState: string;
            };
            qrCode: {
                alt: string;
                properties: {
                    data: {
                        hint: string;
                        label: string;
                    };
                    size: {
                        hint: string;
                        label: string;
                    };
                };
            };
            textPropertyField: {
                i18nCard: {
                    chip: {
                        commonScreen: {
                            label: string;
                        };
                    };
                    commonKeyWarning: string;
                    configure: string;
                    createTitle: string;
                    i18nKey: string;
                    i18nKeyInputHint: string;
                    i18nKeyInputPlaceholder: string;
                    language: string;
                    languageText: string;
                    languageTextPlaceholder: string;
                    selectI18nKey: string;
                    selectLanguage: string;
                    title: string;
                    tooltip: {
                        addNewTranslation: string;
                        commonKeyTooltip: string;
                        editExistingTranslation: string;
                    };
                    updateTitle: string;
                };
                placeholder: string;
                tooltip: {
                    configureTranslation: string;
                    enableBrandingRequired: string;
                };
            };
        };
        executions: {
            authsignal: {
                actionCode: {
                    hint: string;
                    label: string;
                    placeholder: string;
                    validation: {
                        required: string;
                        requiredNotification: string;
                    };
                };
                description: string;
            };
            confirmationCode: {
                configurationHint: string;
            };
            flowHandoff: {
                defaultTargets: {
                    deviceRegistration: string;
                    passwordRecovery: string;
                    profileUpdate: string;
                    registration: string;
                };
                expiryTime: string;
                expiryTimeHint: string;
                expiryTimeLabel: string;
                expiryTimePlaceholder: string;
                expiryTimeUnit: string;
                targetUrlDefaultHint: string;
                targetUrlDescription: string;
                targetUrlHint: string;
                targetUrlLabel: string;
                targetUrlPlaceholder: string;
            };
            landing: {
                message: string;
            };
            names: {
                apple: string;
                confirmationCode: string;
                default: string;
                digitalWallet: string;
                facebook: string;
                github: string;
                google: string;
                flowExtension: string;
                microsoft: string;
                passkeyEnrollment: string;
                magicLink: string;
            };
            tooltip: {
                configurationHint: string;
            };
            userVerification: {
                allowMyAccountHint: string;
                allowMyAccountLabel: string;
                tokenValidityPeriodHint: string;
                tokenValidityPeriodLabel: string;
                tokenValidityPeriodPlaceholder: string;
                tokenValidityPeriodUnit: string;
            };
        };
        labels: {
            disableFlow: string;
            enableFlow: string;
        };
        notificationPanel: {
            emptyMessages: {
                errors: string;
                info: string;
                warnings: string;
            };
            header: string;
            tabs: {
                errors: string;
                info: string;
                warnings: string;
            };
            trigger: {
                label: string;
            };
        };
        notifications: {
            brandingPreferenceFetch: {
                genericError: {
                    description: string;
                    message: string;
                };
            };
            customTextPreferenceMetaFetch: {
                genericError: {
                    description: string;
                    message: string;
                };
            };
            conditionalBranchingDisabled: {
                warning: {
                    description: string;
                    message: string;
                };
            };
            ruleMetadataUnavailable: {
                warning: {
                    description: string;
                    message: string;
                };
            };
            decisionStepLimit: {
                warning: {
                    description: string;
                    message: string;
                };
            };
            disableFlow: {
                genericError: {
                    description: string;
                    message: string;
                };
                success: {
                    description: string;
                    message: string;
                };
            };
            enableFlow: {
                genericError: {
                    description: string;
                    message: string;
                };
                success: {
                    description: string;
                    message: string;
                };
            };
            fallbackTextPreferenceFetch: {
                genericError: {
                    description: string;
                    message: string;
                };
            };
            fetchFlowConfig: {
                genericError: {
                    description: string;
                    message: string;
                };
            };
            flowMetadataFetch: {
                genericError: {
                    description: string;
                    message: string;
                };
            };
            textPreferenceFetch: {
                genericError: {
                    description: string;
                    message: string;
                };
            };
            restoreFromHistory: {
                genericError: {
                    description: string;
                    message: string;
                };
                invalidData: {
                    description: string;
                    message: string;
                };
                success: {
                    description: string;
                    message: string;
                };
            };
            updateI18nKey: {
                genericError: {
                    description: string;
                    message: string;
                };
                success: {
                    description: string;
                    message: string;
                };
            };
            revertFlow: {
                genericError: {
                    description: string;
                    message: string;
                };
                success: {
                    description: string;
                    message: string;
                };
            };
        };
        modals: {
            revertFlow: {
                title: string;
                description: string;
                warning: string;
                assertionHint: string;
            };
        };
        tooltips: {
            enableFlow: string;
            disableFlow: string;
        };
        validation: {
            fields: {
                button: {
                    action: string;
                    general: string;
                    text: string;
                    variant: string;
                };
                checkbox: {
                    general: string;
                    identifier: string;
                    label: string;
                };
                divider: {
                    general: string;
                    variant: string;
                };
                image: {
                    general: string;
                    src: string;
                    variant: string;
                };
                input: {
                    general: string;
                    idpName: string;
                    identifier: string;
                    label: string;
                };
                otpInput: {
                    general: string;
                    label: string;
                };
                phoneNumberInput: {
                    general: string;
                    identifier: string;
                    label: string;
                };
                richText: {
                    general: string;
                    text: string;
                };
                typography: {
                    general: string;
                    text: string;
                    variant: string;
                };
                preferenceManagement: {
                    general: string;
                    purposeAttributesRequired: string;
                    purposesRequired: string;
                };
                policyConsent: {
                    general: string;
                    noPoliciesAvailable: string;
                    policiesRequired: string;
                };
                qrCode: {
                    data: string;
                    general: string;
                };
                flowExtension: {
                    general: string;
                    actionId: string;
                };
            };
            executionStep: {
                disallowedComponents: string;
            };
            organizationAttributes: {
                federatedAuthenticationNotSupported: string;
                missingOrganizationName: string;
            };
            ruleEvaluation: {
                incompleteRules: string;
                noConditionalBranch: string;
                unconnectedBranches: string;
            };
            userResolveExecutorFields: {
                message: string;
                messageWithUserIdentifier: string;
            };
            userResolveRequiresFactors: {
                message: string;
            };
            variables: {
                invalid: string;
                tooManyHeaders: string;
                tooManyRuntimeValues: string;
            };
        };
        steps: {
            end: {
                flowCompletionProperties: string;
            };
            start: {
                node: {
                    configure: string;
                    heading: string;
                    none: string;
                };
                variables: {
                    abTestingKey: string;
                    add: {
                        headers: string;
                        runtimeValues: string;
                    };
                    dataTypes: {
                        BOOLEAN: string;
                        DECIMAL: string;
                        INTEGER: string;
                        NUMBER_ARRAY: string;
                        STRING: string;
                        STRING_ARRAY: string;
                    };
                    descriptions: {
                        headers: string;
                        runtimeValues: string;
                    };
                    disabled: string;
                    empty: {
                        headers: string;
                        runtimeValues: string;
                    };
                    errors: {
                        abTestingKeyOutOfRange: string;
                        duplicate: string;
                        invalidName: string;
                        invalidRuntimeValueName: string;
                        notAnInteger: string;
                        reserved: string;
                        tooManyValues: string;
                        valueTooLong: string;
                    };
                    fields: {
                        abTestingKeyValueHint: string;
                        dataType: string;
                        initialValue: string;
                        initialValueHint: string;
                        name: string;
                        noValue: string;
                        clientWritable: string;
                        clientWritableHint: string;
                    };
                    headings: {
                        headers: string;
                        runtimeValues: string;
                    };
                    limitReached: string;
                    remove: string;
                    tabs: {
                        headers: string;
                        runtimeValues: string;
                    };
                };
            };
        };
        validationStatusLabels: {
            error: string;
            errors: string;
            info: string;
            warning: string;
            warnings: string;
        };
        versionHistory: {
            currentVersion: string;
            emptyState: string;
            hint: string;
            moreActions: string;
            panelTitle: string;
            restoreAction: string;
            restoreDialog: {
                cancel: string;
                noFlowData: string;
                restore: string;
                restoring: string;
                title: string;
                warningAlert: {
                    title: string;
                    description: string;
                };
                previewContainer: {
                    title: string;
                    description: string;
                };
            };
            restoreVersion: string;
            unknownAuthor: string;
        };
    };
    deviceRegistration: {
        flowDisplayName: string;
        notifications: {
            fetchFlow: {
                genericError: {
                    description: string;
                    message: string;
                };
            };
            updateFlow: {
                genericError: {
                    description: string;
                    message: string;
                };
                success: {
                    description: string;
                    message: string;
                };
            };
        };
        steps: {
            end: {
                description: string;
                flowCompletionNotification: {
                    label: string;
                    hint: string;
                };
            };
        };
    };
    label?: string;
    passwordRecovery: {
        banner: {
            description: string;
            title: string;
        };
        flowDisplayName: string;
        name: string;
        steps: {
            end: {
                description: string;
                autoLogin: {
                    label: string;
                    hint: string;
                };
                flowCompletionNotification: {
                    label: string;
                    hint: string;
                };
            };
        };
    };
    profileUpdate: {
        flowDisplayName: string;
        notifications: {
            updateProfileUpdateFlow: {
                genericError: {
                    description: string;
                    message: string;
                };
                success: {
                    description: string;
                    message: string;
                };
            };
        };
        steps: {
            end: {
                description: string;
                flowCompletionNotification: {
                    label: string;
                    hint: string;
                };
            };
        };
    };
    registrationFlow: {
        flowDisplayName: string;
        notifications: {
            updateFlowConfig: {
                genericError: {
                    description: string;
                    message: string;
                };
            };
            updateRegistrationFlow: {
                genericError: {
                    description: string;
                    message: string;
                };
                success: {
                    description: string;
                    message: string;
                };
            };
        };
        steps: {
            emailConfirmation: string;
            end: {
                account: string;
                description: string;
                accountVerification: {
                    label: string;
                    hint: string;
                    warning: string;
                };
                accountActivation: {
                    activateImmediately: {
                        label: string;
                        hint: string;
                    };
                };
                accountFlowCompletion: {
                    label: string;
                    hint: string;
                };
                autoLogin: {
                    label: string;
                    hint: string;
                };
                provisionTarget: {
                    label: string;
                    currentOrganization: {
                        label: string;
                        hint: string;
                    };
                    newOrganization: {
                        label: string;
                        hint: string;
                    };
                };
                organization: {
                    label: string;
                    hint: string;
                };
                organizationRoles: {
                    defaultRole: string;
                    unavailable: string;
                    label: string;
                    placeholder: string;
                    hint: string;
                    fetchError: string;
                    noPermission: string;
                };
            };
        };
    };
}
