/*
 * Copyright (c) 2025-2026, WSO2 LLC. (http://www.wso2.com).
 *
 * WSO2 LLC. licenses this file to you under the Apache License,
 * Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

"use strict";

/**
 * Strips surrounding double curly braces from a string (e.g. "{{key}}" → "key").
 *
 * @param {string} s - The string to strip.
 * @returns {string} The stripped string, or the original value if no braces are present.
 */
function stripBraces(s) {
    return s && s.startsWith("{{") && s.endsWith("}}") ? s.slice(2, -2) : s;
}

/**
 * Whether a string is an i18n token.
 */
function isI18nToken(s) {
    return !!s && s.startsWith("{{") && s.endsWith("}}");
}

/**
 * Returns the i18n keys for the given error code.
 *
 * @param {string} errorCode - The error code (e.g., "60001")
 * @returns {object} The i18n keys for the given error code.
 */
function getI18nKeyForError(errorCode, flowType, errorMessage, errorDescription) {
    switch (errorCode) {
        case "FE-60001":

            return {
                message: "orchestration.flow.error.invalid.flow.id.message",
                description: "orchestration.flow.error.invalid.flow.id.description"
            };

        case "FE-60002":

            return {
                message: "sign.up.error.username.not.provided.message",
                description: "sign.up.error.username.not.provided.description",
                portalUrlStatus: "true"
            };

        case "FEE-60001":
        case "FE-60003":

            return {
                message: "sign.up.error.username.already.exists.message",
                description: "sign.up.error.username.already.exists.description",
                portalUrlStatus: "true"
            };

        case "FE-60004":

            if( flowType === "USER_REGISTRATION") {
                return {
                    message: "sign.up.flow.error.undefined.flow.id.message",
                    description: "sign.up.flow.error.undefined.flow.id.description"
                };
            } else if (flowType === "INVITED_USER_REGISTRATION") {
                return {
                    message: "invited.user.registration.flow.error.undefined.flow.id.message",
                    description: "invited.user.registration.flow.error.undefined.flow.id.description"
                };
            } else if( flowType === "PASSWORD_RECOVERY") {
                return {
                    message: "password.reset.flow.error.undefined.flow.id.message",
                    description: "password.reset.flow.error.undefined.flow.id.description"
                };
            }
            return {
                message: "orchestration.flow.error.undefined.flow.id.message",
                description: "orchestration.flow.error.undefined.flow.id.description"
            };

        case "FEE-60002":
        case "FE-60005":

            return {
                message: "sign.up.error.invalid.username.message",
                description: "sign.up.error.invalid.username.description",
                portalUrlStatus: "true"
            };

        case "FE-60006":

            if( flowType === "USER_REGISTRATION") {
                return {
                    message: "sign.up.error.failed.message",
                    description: "sign.up.error.failed.description",
                    portalUrlStatus: "true"
                };
            } else if (flowType === "INVITED_USER_REGISTRATION") {
                if (errorDescription && errorDescription.startsWith("Invalid Code")) {
                    return {
                        message: "invited.user.registration.flow.error.invalid.code.message",
                        description: "invited.user.registration.flow.error.invalid.code.description"
                    };
                }
                return {
                    message: "invited.user.registration.failed.message",
                    description: "invited.user.registration.failed.description",
                    portalUrlStatus: "true"
                };
            } else if( flowType === "PASSWORD_RECOVERY") {
                return {
                    message: "password.reset.failed.message",
                    description: "password.reset.failed.description",
                    portalUrlStatus: "true"
                };
            }
            return {
                message: "orchestration.flow.error.failed.message",
                description: "orchestration.flow.error.failed.description",
                portalUrlStatus: "true"
            };

        case "FE-60007":

            if( flowType === "USER_REGISTRATION") {
                return {
                    message: "sign.up.error.request.processing.failed.message",
                    description: "sign.up.error.request.processing.failed.description",
                    portalUrlStatus: "true"
                };
            } else if (flowType === "INVITED_USER_REGISTRATION") {
                return {
                    message: "invited.user.registration.error.request.processing.failed.message",
                    description: "invited.user.registration.error.request.processing.failed.description",
                    portalUrlStatus: "true"
                };
            } else if( flowType === "PASSWORD_RECOVERY") {
                return {
                    message: "password.reset.error.request.processing.failed.message",
                    description: "password.reset.error.request.processing.failed.description",
                    portalUrlStatus: "true"
                };
            }
            return {
                message: "orchestration.flow.error.request.processing.failed.message",
                description: "orchestration.flow.error.request.processing.failed.description",
                portalUrlStatus: "true"
            };

        case "FE-60008":

            return {
                message: "orchestration.flow.error.invalid.user.input.message",
                description: "orchestration.flow.error.invalid.user.input.description",
                portalUrlStatus: "true"
            };

        case "FE-60009":

            return {
                message: "orchestration.flow.error.invalid.actionId.message",
                description: "orchestration.flow.error.invalid.actionId.description"
            };

        case "FE-60010":

            return {
                message: "orchestration.flow.error.invalid.captcha.message",
                description: "orchestration.flow.error.invalid.captcha.description",
                portalUrlStatus: "true"
            };

        case "FE-60011":

            return {
                message: "orchestration.flow.error.no.flowType.message",
                description: "orchestration.flow.error.no.flowType.description",
                portalUrlStatus: "true"
            };

        case "FE-60101":

            return {
                message: "orchestration.flow.error.dynamic.portal.not.enabled.message",
                description: "orchestration.flow.error.dynamic.portal.not.enabled.description",
                portalUrlStatus: "true"
            };

        case "FE-60102":

            return {
                message: "orchestration.flow.error.self.registration.not.enabled.message",
                description: "orchestration.flow.error.self.registration.not.enabled.description",
                portalUrlStatus: "true"
            };

        case "FE-60103":

            return {
                message: "orchestration.flow.error.invalid.flowType.message",
                description: "orchestration.flow.error.invalid.flowType.description"
            };

        case "FE-60104":

            return {
                message: "orchestration.flow.error.disabled.flow.message",
                description: "orchestration.flow.error.disabled.flow.description",
                portalUrlStatus: "true"
            };

        case "FEE-60003":
        case "FE-60012":

            return {
                message: "orchestration.flow.error.preUpdatePassword.action.failure.message",
                description: "orchestration.flow.error.preUpdatePassword.action.failure.description",
                portalUrlStatus: "true"
            };

        case "FEE-60007":

            return {
                message: "orchestration.flow.error.password.history.violation.message",
                description: "orchestration.flow.error.password.history.violation.description",
                portalUrlStatus: "true"
            };

        case "FE-65034":
        case "FE-60017":

            return {
                message: stripBraces(errorMessage) || "orchestration.flow.error.failed.message",
                description: stripBraces(errorDescription) || "orchestration.flow.error.failed.description",
                portalUrlStatus: "true"
            };

        case "VP-60001":

            return {
                message: stripBraces(errorMessage) || "wallet.vp.error.failed.message",
                description: "wallet.vp.error.failed.description"
            };

        case "VP-60002":

            return {
                message: "wallet.vp.error.expired.message",
                description: "wallet.vp.error.expired.description"
            };

        case "VP-65001":

            return {
                message: stripBraces(errorMessage) || "wallet.vp.error.generic.message",
                description: "wallet.vp.error.generic.description"
            };

        case "VP-65002":

            return {
                message: "wallet.vp.error.network.message",
                description: "wallet.vp.error.network.description"
            };

        case "DR-60002":

            return {
                message: "device.registration.error.signature.invalid.message",
                description: "device.registration.error.signature.invalid.description",
                portalUrlStatus: "true"
            };

        case "DR-60004":

            return {
                message: "device.registration.error.not.compliant.message",
                description: "device.registration.error.not.compliant.description",
                portalUrlStatus: "true"
            };

        case "DR-60005":

            return {
                message: "device.registration.error.device.data.required.message",
                description: "device.registration.error.device.data.required.description",
                portalUrlStatus: "true"
            };

        case "DR-60007":

            return {
                message: "device.registration.error.code.invalid.message",
                description: "device.registration.error.code.invalid.description",
                portalUrlStatus: "true"
            };

        case "DR-60008":

            return {
                message: "device.registration.error.code.limit.message",
                description: "device.registration.error.code.limit.description",
                portalUrlStatus: "true"
            };

        case "DR-60009":

            return {
                message: "device.registration.error.pairing.code.invalid.message",
                description: "device.registration.error.pairing.code.invalid.description",
                portalUrlStatus: "true"
            };

        case "DR-60010":

            return {
                message: "device.registration.error.device.model.invalid.message",
                description: "device.registration.error.device.model.invalid.description",
                portalUrlStatus: "true"
            };

        default:

            // An executor registered by a connector deployed on the server has no case above. Those can be handled through here.
            if (isI18nToken(errorMessage) || isI18nToken(errorDescription)) {
                return {
                    message: isI18nToken(errorMessage)
                        ? stripBraces(errorMessage)
                        : "orchestration.flow.error.failed.message",
                    description: isI18nToken(errorDescription)
                        ? stripBraces(errorDescription)
                        : "orchestration.flow.error.failed.description",
                    portalUrlStatus: "true"
                };
            }

            return {
                message: "orchestration.flow.error.failed.message",
                description: "orchestration.flow.error.failed.description",
                portalUrlStatus: "true"
            };
    }
}
