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

import { useCallback, useState } from "react";
import { DEFAULT_ALPHANUMERIC_REGEX, DEFAULT_EMAIL_REGEX } from "../constants/validation-constants";
import { isFutureDate, parseIsoDate, validateWithRegex } from "../utils/validation-utils";

/**
 * A custom hook for validating form fields using a flexible “rules” approach.
 *
 * @param {object} config - The component config, including:
 *   - required: boolean (if the field is mandatory)
 *   - validations: an array of validation group arrays (e.g. [[rule1, rule2], [rule3]])
 *   - name: a unique name/identifier for the field
 * @returns {{ fieldErrors: string[], validate: (value: string) => boolean }}
 */
const useFieldValidation = (validationConfig) => {
    const [ fieldErrors, setFieldErrors ] = useState([]);
    const [ failedRuleNames, setFailedRuleNames ] = useState([]);

    /**
     * Utility: Extract a numeric condition (e.g. "min.length") from the conditions array.
     */
    const getNumCondition = (conditions = [], conditionKey) => {
        const found = conditions.find(cond => cond.key === conditionKey);

        return found ? parseInt(found.value, 10) : null;
    };

    /**
     * Utility: Extract a string condition (e.g. "pattern") from the conditions array.
     */
    const getStrCondition = (conditions = [], conditionKey) => {
        const found = conditions.find(cond => cond.key === conditionKey);

        return found ? found.value : null;
    };

    /**
     * Validate a single rule object (e.g. { type: "RULE", name: "LengthValidator", conditions: [...] }).
     * Return an error message if invalid, or `null` if valid.
     */
    const validateRule = useCallback((rule, value, compareValue) => {
        if (rule.type !== "RULE") return null;

        const { name, conditions } = rule;

        switch (name) {
            case "LengthValidator": {
                const minLen = getNumCondition(conditions, "min.length");
                const maxLen = getNumCondition(conditions, "max.length");

                if (minLen && maxLen) {
                    if (value.length < minLen || value.length > maxLen) {
                        return { message: `Must be between ${minLen} and ${maxLen} characters long.`, ruleName: name };
                    }
                }
                else if (minLen) {
                    if (value.length < minLen) {
                        return { message: `Must be at least ${minLen} characters long.`, ruleName: name };
                    }
                }
                else if (maxLen) {
                    if (value.length > maxLen) {
                        return { message: `Must be at most ${maxLen} characters long.`, ruleName: name };
                    }
                }

                break;
            }

            case "NumeralValidator": {
                const minNumbers = getNumCondition(conditions, "min.length");

                if (minNumbers) {
                    const digitCount = (value.match(/\d/g) || []).length;

                    if (digitCount < minNumbers) {
                        return { message: `Must contain at least ${minNumbers} number(s).`, ruleName: name };
                    }
                }

                break;
            }

            case "UpperCaseValidator": {
                const minUpper = getNumCondition(conditions, "min.length");

                if (minUpper) {
                    const upperCount = (value.match(/[A-Z]/g) || []).length;

                    if (upperCount < minUpper) {
                        return { message: `Must contain at least ${minUpper} uppercase letter(s).`, ruleName: name };
                    }
                }

                break;
            }

            case "LowerCaseValidator": {
                const minLower = getNumCondition(conditions, "min.length");

                if (minLower) {
                    const lowerCount = (value.match(/[a-z]/g) || []).length;

                    if (lowerCount < minLower) {
                        return { message: `Must contain at least ${minLower} lowercase letter(s).`, ruleName: name };
                    }
                }

                break;
            }

            case "SpecialCharacterValidator": {
                const minSpecial = getNumCondition(conditions, "min.length");

                if (minSpecial && minSpecial > 0) {
                    const specialCount = (value.match(/[^a-zA-Z0-9]/g) || []).length;

                    if (specialCount < minSpecial) {
                        return { message: `Must contain at least ${minSpecial} special character(s).`, ruleName: name };
                    }
                }

                break;
            }

            case "RegexValidator": {
                const pattern = getStrCondition(conditions, "pattern");

                if (pattern) {
                    const re = new RegExp(pattern);

                    if (!re.test(value)) {
                        return { message: "Invalid format.", ruleName: name };
                    }
                }

                break;
            }

            case "PhoneNumberValidator": {
                const pattern = getStrCondition(conditions, "pattern");

                if (pattern) {
                    const re = new RegExp(pattern);

                    if (!re.test(value)) {
                        return { message: "Please enter a valid phone number.", ruleName: name };
                    }
                }

                break;
            }

            case "ConfirmPasswordValidator": {
                if (value !== compareValue) {
                    return { message: "Must match with the password.", ruleName: name };
                }

                break;
            }

            case "EmailFormatValidator": {
                if (!validateWithRegex(value, DEFAULT_EMAIL_REGEX)) {
                    return { message: "Must use a valid email address.", ruleName: name };
                }

                break;
            }

            case "AlphanumericValidator": {
                if (!validateWithRegex(value, DEFAULT_ALPHANUMERIC_REGEX)) {
                    return { message: "Must contain only alphanumeric characters.", ruleName: name };
                }

                break;
            }

            case "UniqueCharacterValidator": {
                const minUniqueChars = getNumCondition(conditions, "min.unique.character");

                if (minUniqueChars && minUniqueChars > 0) {
                    const uniqueCount = new Set(value.split("")).size;

                    if (uniqueCount < minUniqueChars) {
                        return {
                            message: `Must contain at least ${minUniqueChars} unique character(s).`,
                            ruleName: name
                        };
                    }
                }

                break;
            }

            case "RepeatedCharacterValidator": {
                const maxRepeatedChars = getNumCondition(conditions, "max.consecutive.character");

                if (maxRepeatedChars && maxRepeatedChars > 0) {
                    let longestRun = 0;
                    let currentRun = 0;
                    let previousChar = null;

                    for (const character of value) {
                        currentRun = character === previousChar ? currentRun + 1 : 1;
                        previousChar = character;
                        longestRun = Math.max(longestRun, currentRun);
                    }

                    if (longestRun > maxRepeatedChars) {
                        return {
                            message: `Must not contain more than ${maxRepeatedChars} repeated character(s).`,
                            ruleName: name
                        };
                    }
                }

                break;
            }

            case "DateValidator": {
                if (!value) {
                    break;
                }

                if (!parseIsoDate(value)) {
                    return { message: "Must be a valid date in the format YYYY-MM-DD.", ruleName: name };
                }

                const disallowFuture = getStrCondition(conditions, "disallow.future") === "true";

                if (disallowFuture && isFutureDate(value)) {
                    return { message: "Cannot be a future date.", ruleName: name };
                }

                break;
            }

            default:
                return null;
        }

        return null;
    }, []);

    /**
     * Validate the given `value` using the config’s required property
     * and all rule arrays in config.validations.
     */
    const validate = useCallback((config, value, compareValue) => {
        const validationMessages = [];
        const failedRules = [];

        if (config.required && !value) {
            validationMessages.push("This field is required.");
        }

        const validations = validationConfig || [];

        for (const rule of validations) {
            const result = validateRule(rule, value, compareValue);

            if (result) {
                validationMessages.push(result.message);
                failedRules.push(result.ruleName);
            }
        }

        setFieldErrors(validationMessages);
        setFailedRuleNames(failedRules);

        return {
            errors: validationMessages,
            isValid: validationMessages.length === 0
        };
    }, [ validationConfig, validateRule ]);

    return { failedRuleNames, fieldErrors, validate };
};

export default useFieldValidation;
