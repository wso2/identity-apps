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

import { fireEvent, render, screen, within } from "@wso2is/unit-testing/utils";
import React from "react";
import "@testing-library/jest-dom";
import { ConditionExpressionsMetaDataInterface } from "../../models/meta";
import { RuleWithoutIdInterface } from "../../models/rules";
import { RulesProvider } from "../../providers/rules-provider";
import Rules from "../rules";

const TOKEN_EXCHANGE: string = "urn:ietf:params:oauth:grant-type:token-exchange";

const metaData: ConditionExpressionsMetaDataInterface = [
    {
        field: { displayName: "grant type", name: "grantType" },
        operators: [ { displayName: "equals", name: "equals" } ],
        value: {
            inputType: "options",
            valueType: "string",
            values: [
                { displayName: "password", name: "password" },
                { displayName: "token exchange", name: TOKEN_EXCHANGE }
            ]
        }
    }
];

const getOfferedValues = (savedValue: string, hiddenValues: string[]): string[] => {
    const rule: RuleWithoutIdInterface = {
        condition: "OR",
        rules: [
            {
                condition: "AND",
                expressions: [ { field: "grantType", operator: "equals", value: savedValue } ]
            }
        ]
    } as RuleWithoutIdInterface;

    render(
        <RulesProvider
            conditionExpressionsMetaData={ metaData }
            initialData={ rule }
            hidden={ { values: hiddenValues } }
        >
            <Rules />
        </RulesProvider>
    );

    const selects: HTMLElement[] = screen.getAllByRole("combobox");

    // Field, operator and value, in that order.
    fireEvent.mouseDown(selects[selects.length - 1]);

    return within(screen.getByRole("listbox")).getAllByRole("option")
        .map((option: HTMLElement) => option.textContent);
};

describe("Hidden values of a rule condition", () => {
    it("offers every value when none is hidden", () => {
        expect(getOfferedValues("password", [])).toEqual([ "password", "token exchange" ]);
    });

    it("does not offer a hidden value", () => {
        expect(getOfferedValues("password", [ TOKEN_EXCHANGE ])).toEqual([ "password" ]);
    });

    it("keeps showing a hidden value that is already saved in the rule", () => {
        expect(getOfferedValues(TOKEN_EXCHANGE, [ TOKEN_EXCHANGE ])).toEqual([ "password", "token exchange" ]);
        expect(screen.getAllByText("token exchange").length).toBeGreaterThan(1);
    });
});
