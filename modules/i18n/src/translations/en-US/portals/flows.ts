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
import { flowsNS } from "../../../models";

export const flows: flowsNS = {
    askPassword: {
        banner: {
            description: "Provide a seamless invited user onboarding experience to your users by customizing the registration flow to suit your organization's needs.",
            title: "Construct your ideal invited user registration experience with our new <1>Invited User Registration Flow Builder</1>"
        },
        flowDisplayName: "Invited User Registration",
        steps: {
            end: {
                autoLogin: {
                    hint: "Immediately log the user in once the flow is completed, without additional steps.",
                    label: "Auto Login"
                },
                description: "The <1>End Screen</1> defines what happens once the invited user registration flow is completed. It allows you to control the user's final experience by selecting one of the following outcomes:",
                flowCompletionNotification: {
                    hint: "Notify the user via email once the flow is successfully completed.",
                    label: "Send a notification email on flow completion"
                }
            }
        }
    },
    core: {
        autoSave: {
            savingInProgress: "Auto-saving..."
        },
        breadcrumb: "Edit {{flowType}} Flow",
        elements: {
            richText: {
                linkEditor: {
                    linkTargetHint: "Allow admin to control whether links open in the same tab or new tab",
                    linkTargetLabel: "Open link in new tab",
                    newTabHint: "Link will open in a new browser tab",
                    placeholder: "Enter link URL here...",
                    predefinedUrls: {
                        applicationAccessUrl: "Application Access URL",
                        callbackOrApplicationAccessUrl: "Callback or Application Access URL",
                        customUrl: "Custom URL",
                        privacyPolicyUrl: "Privacy Policy URL",
                        supportEmail: "Contact Support Email",
                        termsOfUseUrl: "Terms of Use URL"
                    },
                    sameTabHint: "Link will open in the same browser tab",
                    urlTypeLabel: "URL Type"
                },
                placeholder: "Enter rich text content here..."
            },
            preferenceManagement: {
                emptyState: "No purposes configured"
            },
            policyConsent: {
                emptyState: "No policies configured"
            },
            qrCode: {
                alt: "QR code preview",
                properties: {
                    data: {
                        hint: "Text or link to encode.",
                        label: "Data"
                    },
                    size: {
                        hint: "Size in pixels, from 96 to 480.",
                        label: "Size"
                    }
                }
            },
            textPropertyField: {
                i18nCard: {
                    chip: {
                        commonScreen: {
                            label: "Common"
                        }
                    },
                    commonKeyWarning: "You are editing a shared translation key that affects multiple pages across the system. Changes will be reflected on all pages that use this key.",
                    configure: "More",
                    createTitle: "Create Translations",
                    i18nKey: "Translation key",
                    i18nKeyInputHint: "Translation key will be prefixed with '{{newI18nKeyPrefix}}' and added to the {{primaryI18nScreen}} screen",
                    i18nKeyInputPlaceholder: "Enter a new translation key",
                    language: "Language",
                    languageText: "Translation",
                    languageTextPlaceholder: "Enter text for the selected language",
                    selectI18nKey: "Select a translation key",
                    selectLanguage: "Select language",
                    title: "Translations - {{propertyKey}}",
                    tooltip: {
                        addNewTranslation: "Add a new translation",
                        commonKeyTooltip: "This is a shared translation key used across multiple end user facing pages",
                        editExistingTranslation: "Update an existing translation"
                    },
                    updateTitle: "Update Translations"
                },
                placeholder: "Enter {{propertyName}}",
                tooltip: {
                    configureTranslation: "Configure translation",
                    enableBrandingRequired: "Enable branding to update translations. <1>Go to Branding</1>"
                }
            }
        },
        executions: {
            authsignal: {
                actionCode: {
                    hint: "Action code of the flow in the Authsignal Portal. Each Authsignal node must set its own action code.",
                    label: "Action code",
                    placeholder: "Enter the Authsignal action code, e.g. sign-up",
                    validation: {
                        required: "Action code is required.",
                        requiredNotification: "Set the action code of the Authsignal step."
                    }
                },
                description: "Configure the Authsignal flow that runs at this step."
            },
            confirmationCode: {
                configurationHint: "Allow users to set their own passwords during admin-initiated onboarding and configure related settings."
            },
            flowHandoff: {
                defaultTargets: {
                    deviceRegistration: "Device Registration page",
                    passwordRecovery: "Recovery Portal",
                    profileUpdate: "Profile Management page",
                    registration: "Self Signup page"
                },
                expiryTime: "Link valid {{expiryTime}} s",
                expiryTimeHint: "How long the link stays valid.",
                expiryTimeLabel: "Link valid for",
                expiryTimePlaceholder: "Enter expiry time",
                expiryTimeUnit: "seconds",
                targetUrlDefaultHint: "The page the one-time link points to, where the flow will continue. " +
                    "Leave empty to use the default {{target}}.",
                targetUrlDescription: "Get a one-time link to continue flow at",
                targetUrlHint: "The page the one-time link points to, where the flow will continue. Leave empty " +
                    "to use the {{target}}.",
                targetUrlLabel: "Continue at",
                targetUrlPlaceholder: "https://myapp.com/manage-profile"
            },
            landing:{
                message: "Configure the {{executor}} settings and publish to apply the changes."
            },
            names: {
                apple: "Apple",
                confirmationCode: "Confirmation Code",
                default: "Execution",
                digitalWallet: "Digital Wallet",
                facebook: "Facebook",
                flowExtension: "Flow Extension",
                github: "GitHub",
                google: "Google",
                magicLink: "Magic Link",
                microsoft: "Microsoft",
                passkeyEnrollment: "Enroll Passkey"
            },
            tooltip: {
                configurationHint: "Configure"
            },
            userVerification: {
                allowMyAccountHint: "Let users start this flow from My Account.",
                allowMyAccountLabel: "Allow My Account",
                tokenValidityPeriodHint: "Only tokens issued within this time are accepted.",
                tokenValidityPeriodLabel: "Maximum token age",
                tokenValidityPeriodPlaceholder: "Enter the maximum token age",
                tokenValidityPeriodUnit: "minutes"
            }
        },
        labels: {
            disableFlow: "Disable",
            enableFlow: "Enable"
        },
        modals: {
            revertFlow: {
                assertionHint: "Please confirm your action",
                description: "This action will permanently delete all customizations and revert the flow back to its initial state.",
                title: "Revert {{flowType}} Flow?",
                warning: "This action cannot be undone."
            }
        },
        notificationPanel: {
            emptyMessages: {
                errors: "No errors found.",
                info: "No information messages found.",
                warnings: "No warnings found."
            },
            header: "Notifications",
            tabs: {
                errors: "Errors",
                info: "Info",
                warnings: "Warnings"
            },
            trigger: {
                label: "Notifications"
            }
        },
        notifications: {
            brandingPreferenceFetch: {
                genericError: {
                    description: "An error occurred while fetching the branding preferences.",
                    message: "Branding Preference Fetch Error"
                }
            },
            customTextPreferenceMetaFetch: {
                genericError: {
                    description: "An error occurred while fetching the custom text preference metadata.",
                    message: "Custom Text Preference Meta Fetch Error"
                }
            },
            conditionalBranchingDisabled: {
                warning: {
                    description: "Conditional branching is not enabled on the server, so decision steps cannot "
                        + "be configured. Decision steps already in the flow are kept, but the flow cannot be "
                        + "saved with them.",
                    message: "Conditional Branching Not Enabled"
                }
            },
            ruleMetadataUnavailable: {
                warning: {
                    description: "The fields decision step conditions can use could not be loaded, so decision "
                        + "steps cannot be configured. Decision steps already in the flow are kept, but the flow "
                        + "cannot be saved with them until the fields can be loaded.",
                    message: "Decision Steps Unavailable"
                }
            },
            decisionStepLimit: {
                warning: {
                    description: "A flow can have at most {{max}} decision steps.",
                    message: "Decision Step Limit Reached"
                }
            },
            disableFlow: {
                genericError: {
                    description: "An error occurred while disabling the {{flowType}} flow.",
                    message: "Disable {{flowType}} Flow Error"
                },
                success: {
                    description: "Successfully disabled the {{flowType}} flow.",
                    message: "{{flowType}} Flow Disabled"
                }
            },
            enableFlow: {
                genericError: {
                    description: "An error occurred while enabling the {{flowType}} flow.",
                    message: "Enable {{flowType}} Flow Error"
                },
                success: {
                    description: "Successfully enabled the {{flowType}} flow.",
                    message: "{{flowType}} Flow Enabled"
                }
            },
            fallbackTextPreferenceFetch: {
                genericError: {
                    description: "An error occurred while fetching the fallback text preferences.",
                    message: "Fallback Text Preference Fetch Error"
                }
            },
            fetchFlowConfig: {
                genericError: {
                    description: "An error occurred while fetching the {{flowType}} flow configuration.",
                    message: "Fetch {{flowType}} Flow Error"
                }
            },
            flowMetadataFetch: {
                genericError: {
                    description: "An error occurred while fetching the flow metadata.",
                    message: "Flow Metadata Fetch Error"
                }
            },
            restoreFromHistory: {
                genericError: {
                    description: "An error occurred while restoring the flow version.",
                    message: "Failed to restore version"
                },
                invalidData: {
                    description: "Invalid flow data in history item.",
                    message: "Failed to restore version"
                },
                success: {
                    description: "Successfully restored flow to version from {{date}}.",
                    message: "Flow restored successfully"
                }
            },
            revertFlow: {
                genericError: {
                    description: "An error occurred while reverting the {{flowType}} flow.",
                    message: "Revert {{flowType}} Flow Error"
                },
                success: {
                    description: "Successfully reverted the {{flowType}} flow to its initial state.",
                    message: "{{flowType}} Flow Reverted"
                }
            },
            textPreferenceFetch: {
                genericError: {
                    description: "An error occurred while fetching the custom text preferences.",
                    message: "Text Preference Fetch Error"
                }
            },
            updateI18nKey: {
                genericError: {
                    description: "An error occurred while updating the custom text in the flow.",
                    message: "Update Custom Text Error"
                },
                success: {
                    description: "Successfully updated the custom text in the flow.",
                    message: "Update Custom Text Success"
                }
            }
        },
        steps: {
            end: {
                flowCompletionProperties: "Flow completion properties"
            },
            start: {
                node: {
                    configure: "Configure flow variables",
                    heading: "Start",
                    none: "None"
                },
                variables: {
                    abTestingKey: "A number from 0 to 99 kept for each browser. Use it in a condition, such as " +
                        "less than 20, to send a share of users down another branch.",
                    add: {
                        headers: "Add header",
                        runtimeValues: "Add runtime value"
                    },
                    dataTypes: {
                        BOOLEAN: "Boolean",
                        DECIMAL: "Decimal",
                        INTEGER: "Integer",
                        NUMBER_ARRAY: "Array of numbers",
                        STRING: "String",
                        STRING_ARRAY: "Array of strings"
                    },
                    descriptions: {
                        headers: "Headers the flow reads from each request",
                        runtimeValues: "Values the flow keeps while it runs"
                    },
                    disabled: "Flow variables are not enabled on this server.",
                    empty: {
                        headers: "The flow does not read any headers.",
                        runtimeValues: "The flow does not define any runtime values."
                    },
                    errors: {
                        abTestingKeyOutOfRange: "Use a whole number from 0 to 99.",
                        duplicate: "This name is already defined.",
                        invalidName: "Use letters, digits and the allowed separators, up to 64 characters.",
                        invalidRuntimeValueName: "Use only letters and digits, up to 255 characters.",
                        notAnInteger: "Use a whole number.",
                        reserved: "This name is reserved.",
                        tooManyValues: "Add up to {{max}} values.",
                        valueTooLong: "Use up to {{max}} characters for each value."
                    },
                    fields: {
                        abTestingKeyValueHint: "A whole number from {{min}} to {{max}}. Only this value can change.",
                        dataType: "Data type",
                        initialValue: "Initial value (optional)",
                        initialValueHint: "Press Enter to add each value.",
                        name: "Name",
                        noValue: "No value",
                        clientWritable: "Allow app to set this value",
                        clientWritableHint: "The app can set this value when the flow starts."
                    },
                    headings: {
                        headers: "Request headers",
                        runtimeValues: "Runtime values"
                    },
                    limitReached: "This server allows up to {{max}}.",
                    remove: "Remove",
                    tabs: {
                        headers: "Headers",
                        runtimeValues: "Runtime Values"
                    }
                }
            }
        },
        tooltips: {
            disableFlow: "Disable the {{flowType}} flow",
            enableFlow: "Enable the {{flowType}} flow"
        },
        validation: {
            executionStep: {
                disallowedComponents: "This step can't show {{types}} in its current phase. Remove them or "
                    + "change the phase."
            },
            fields: {
                button: {
                    action: "Button must have an action type defined for proper functionality.",
                    general: "Required fields are not properly configured for the button with ID <1>{{id}}</1>.",
                    text: "Button must have text to be displayed to users.",
                    variant: "Button must have a variant defined for proper styling."
                },
                checkbox: {
                    general: "Required fields are not properly configured for the checkbox field with ID <1>{{id}}</1>.",
                    identifier: "Checkbox field must be mapped to an attribute for data collection.",
                    label: "Checkbox field must have a label to be displayed to users."
                },
                divider: {
                    general: "Required fields are not properly configured for the divider with ID <1>{{id}}</1>.",
                    variant: "Divider must have a variant defined for proper styling and orientation."
                },
                flowExtension: {
                    actionId: "A flow extension connection is required and must be selected.",
                    general: "Required fields are not properly configured for the flow extension with ID <1>{{id}}</1>."
                },
                image: {
                    general: "Required fields are not properly configured for the image with ID <1>{{id}}</1>.",
                    src: "Image must have a source URL to be displayed to users.",
                    variant: "Image must have a variant defined for proper styling and layout."
                },
                input: {
                    general: "Required fields are not properly configured for the input field with ID <1>{{id}}</1>.",
                    identifier: "Input field must be mapped to an attribute for data collection.",
                    idpName: "Connection is required and must be selected.",
                    label: "Input field must have a label to be displayed to users."
                },
                otpInput: {
                    general: "Required fields are not properly configured for the OTP input field with ID <1>{{id}}</1>.",
                    label: "OTP input field must have a label to guide users."
                },
                phoneNumberInput: {
                    general: "Required fields are not properly configured for the phone number field with ID <1>{{id}}</1>.",
                    identifier: "Phone number field must be mapped to an attribute for data collection.",
                    label: "Phone number field must have a label to be displayed to users."
                },
                preferenceManagement: {
                    general: "Required fields are not properly configured for the communication preference.",
                    purposeAttributesRequired: "Purpose \"{{purposeName}}\" must have at least one attribute selected.",
                    purposesRequired: "At least one purpose must be added."
                },
                policyConsent: {
                    general: "Required fields are not properly configured for the policy consent.",
                    noPoliciesAvailable: "No policies are available for selection.",
                    policiesRequired: "At least one policy must be selected."
                },
                qrCode: {
                    data: "QR code must have data to encode.",
                    general: "Required fields are not properly configured for the QR code with ID <1>{{id}}</1>."
                },
                richText: {
                    general: "Required fields are not properly configured for the rich text with ID <1>{{id}}</1>.",
                    text: "Rich text must have content to be displayed to users."
                },
                typography: {
                    general: "Required fields are not properly configured for the typography with ID <1>{{id}}</1>.",
                    text: "Typography must have text content to be displayed to users.",
                    variant: "Typography must have a variant defined for proper text styling."
                }
            },
            organizationAttributes: {
                federatedAuthenticationNotSupported: "Organization onboarding is currently supported only with "
                    + "username and password registration. Remove federated authentication from this flow, "
                    + "or remove the organization onboarding fields.",
                missingOrganizationName: "This flow collects organization attributes but no Organization "
                    + "Name, which is required to create an organization. Add an Organization Name field, "
                    + "or these values will be discarded at runtime."
            },
            ruleEvaluation: {
                incompleteRules: "Complete the rules of the decision branches: {{branches}}. Each condition needs a "
                    + "field, an operator and a value.",
                noConditionalBranch: "Add at least one branch with a rule to the decision. A decision with only the "
                    + "default branch has nothing to decide.",
                unconnectedBranches: "Connect the decision branches to the step they lead to: {{branches}}."
            },
            userResolveExecutorFields: {
                message: "Forms with a 'Resolve User' action can only contain a text input field mapped to Username.",
                messageWithUserIdentifier: "Forms with a 'Resolve User' action can only contain text input fields mapped to Username or User Identifier."
            },
            userResolveRequiresFactors: {
                message: "A profile update flow with a Resolve User step must have at least one verification step after it, such as Email OTP, SMS OTP, or Magic Link."
            },
            variables: {
                invalid: "Fix the flow variables on the Start step before saving: {{names}}.",
                tooManyHeaders: "The flow reads more headers than this server allows. Keep up to {{max}}.",
                tooManyRuntimeValues: "The flow defines more runtime values than this server allows. Keep up to "
                    + "{{max}}."
            }
        },
        validationStatusLabels: {
            error: "Error",
            errors: "Errors",
            info: "Info",
            warning: "Warning",
            warnings: "Warnings"
        },
        versionHistory: {
            currentVersion: "Current version",
            emptyState: "No version history available",
            hint: "Please note that the version history is stored locally in your browser and will be lost if you clear your browser data or switch to a different browser or device.",
            moreActions: "More actions",
            panelTitle: "Version History (Local)",
            restoreAction: "Restore",
            restoreDialog: {
                cancel: "Cancel",
                noFlowData: "No flow data available to preview.",
                previewContainer: {
                    description: "The preview below shows the state of the flow in the selected version.",
                    title: "Flow Preview"
                },
                restore: "Restore",
                restoring: "Restoring...",
                title: "Restore this version?",
                warningAlert: {
                    description: "If you proceed, the current flow will be replaced with version from <1>{{timestamp}}</1>. Please take a moment to review the flow preview below before confirming since this action cannot be undone.",
                    title: "Warning"
                }
            },
            restoreVersion: "Restore this version",
            unknownAuthor: "Unknown"
        },
        workflowAlert: {
            description: "A workflow is engaged for this flow. The following settings will not take effect until the workflow is disabled.",
            navigation: "Click <1>here</1> to have a look at the currently engaged workflows.",
            title: "Workflow Engaged"
        }
    },
    deviceRegistration: {
        flowDisplayName: "Device Registration",
        notifications: {
            fetchFlow: {
                genericError: {
                    description: "An error occurred while fetching the device registration flow.",
                    message: "Couldn't retrieve the device registration flow."
                }
            },
            updateFlow: {
                genericError: {
                    description: "Failed to update the device registration flow.",
                    message: "Flow Update Failure"
                },
                success: {
                    description: "Device registration flow updated successfully.",
                    message: "Flow Updated Successfully"
                }
            }
        },
        steps: {
            end: {
                description: "The <1>End Screen</1> defines what happens once the device registration flow is completed. It allows you to control the user's final experience by selecting one of the following outcomes:",
                flowCompletionNotification: {
                    hint: "Notify the user via email once a device is registered.",
                    label: "Send a notification email on flow completion"
                }
            }
        }
    },
    label: "Flows",
    page: {
        description: "Design and customize your user journeys with a no-code flow composer.",
        title: "Flows"
    },
    passwordRecovery: {
        banner: {
            description: "Provide a seamless password recovery experience to your users by customizing the recovery flow to suit your organization's needs.",
            title: "Construct your ideal password recovery experience with our new <1>Password Recovery Flow Builder</1>"
        },
        flowDisplayName: "Password Recovery",
        name: "Password Recovery Flow Builder",
        steps: {
            end: {
                autoLogin: {
                    hint: "Immediately log the user in once the password recovery is completed, without additional steps.",
                    label: "Auto Login"
                },
                description: "The <1>End Screen</1> defines what happens once the password recovery flow is completed. It allows you to control the user's final experience by selecting one of the following outcomes:",
                flowCompletionNotification: {
                    hint: "Notify the user via email once the password recovery flow is successfully completed.",
                    label: "Send a notification email on flow completion"
                }
            }
        }
    },
    profileUpdate: {
        flowDisplayName: "Profile Update",
        notifications: {
            updateProfileUpdateFlow: {
                genericError: {
                    description: "Failed to update the profile update flow.",
                    message: "Flow Update Failure"
                },
                success: {
                    description: "Profile update flow updated successfully.",
                    message: "Flow Updated Successfully"
                }
            }
        },
        steps: {
            end: {
                description: "The <1>End Screen</1> defines what happens once the profile update flow is completed. It allows you to control the user's final experience by selecting one of the following outcomes:",
                flowCompletionNotification: {
                    hint: "Notify the user via email once the profile update flow is successfully completed.",
                    label: "Send a notification email on flow completion"
                }
            }
        }
    },
    registrationFlow: {
        flowDisplayName: "Registration",
        notifications: {
            updateFlowConfig: {
                genericError: {
                    description: "Failed to update the registration flow completion configurations.",
                    message: "Configuration Update Failure"
                }
            },
            updateRegistrationFlow: {
                genericError: {
                    description: "Failed to update the registration flow.",
                    message: "Flow Update Failure"
                },
                success: {
                    description: "Registration flow updated successfully.",
                    message: "Flow Updated Successfully"
                }
            }
        },
        steps: {
            emailConfirmation: "Email Confirmation",
            end: {
                account: "Account",
                accountActivation: {
                    activateImmediately: {
                        hint: "Automatically activate the user account upon creation, allowing immediate access "
                            + "without waiting for verification.",
                        label: "Activate the account on creation"
                    }
                },
                accountFlowCompletion: {
                    hint: "Notify the user via email once the flow is successfully completed.",
                    label: "Send a notification email on flow completion"
                },
                accountVerification: {
                    hint: "Require the user to confirm their account via email before granting access.",
                    label: "Verify the account on flow completion.",
                    warning: "When the flow includes an email verification step (e.g. email OTP), "
                        + "this option will not be applied."
                },
                autoLogin: {
                    hint: "Immediately log the user in once the flow is completed, without additional steps.",
                    label: "Auto Login"
                },
                description: "The <1>End Screen</1> defines what happens once the flow is completed. It allows you "
                    + "to control the user's final experience by selecting one of the following outcomes:",
                organization: {
                    hint: "Applies when this flow includes a step that creates an organization.",
                    label: "Organization"
                },
                organizationRoles: {
                    defaultRole: "{{role}} · Default",
                    fetchError: "Could not load roles or sharing settings. Your saved selections have been kept.",
                    hint: "Assign these roles to the user in the new organization. Only roles shared with all "
                        + "existing and future organizations are available.",
                    label: "Assign roles in the new organization (optional)",
                    noPermission: "You need permission to read roles to configure this selection.",
                    placeholder: "Search shared roles",
                    unavailable: "These configured roles are no longer shared with new organizations: {{roles}}. "
                        + "They will not be assigned. Remove them from this flow or update the sharing settings."
                },
                provisionTarget: {
                    currentOrganization: {
                        hint: "The user stays in the current organization and is shared with the new organization.",
                        label: "The organization this flow runs in"
                    },
                    label: "Create the user in",
                    newOrganization: {
                        hint: "Create the user in the organization this flow creates.",
                        label: "The organization this flow creates"
                    }
                }
            }
        }
    }
};
