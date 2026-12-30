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

// @vitest-environment jsdom

import Autocomplete from "@oxygen-ui/react/Autocomplete";
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import React, { ComponentProps, FunctionComponent, ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { TextFieldAutocomplete } from "./index";

afterEach(cleanup);

const CustomAutocomplete: FunctionComponent<ComponentProps<typeof Autocomplete>> = (
    props: ComponentProps<typeof Autocomplete>
): ReactElement => (
    <Autocomplete { ...props } disablePortal />
);

describe("TextFieldAutocomplete", (): void => {
    it("filters options and lets the user select one with the keyboard", (): void => {
        render(
            <TextFieldAutocomplete
                autoHighlight
                disablePortal
                options={ [ "Email", "Username" ] }
                textFieldProps={ { label: "Claim", placeholder: "Search claims" } }
            />
        );

        const input: HTMLInputElement = screen.getByRole<HTMLInputElement>("combobox", { name: "Claim" });

        expect(input).toHaveAttribute("placeholder", "Search claims");
        fireEvent.focus(input);
        fireEvent.change(input, { target: { value: "ema" } });

        expect(screen.getByRole("option", { name: "Email" })).toBeInTheDocument();
        expect(screen.queryByRole("option", { name: "Username" })).not.toBeInTheDocument();

        fireEvent.keyDown(input, { key: "Enter" });

        expect(input).toHaveValue("Email");
        expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("preserves the external label and allows removing a selection with a custom autocomplete", (): void => {
        render(
            <TextFieldAutocomplete
                autocompleteComponent={ CustomAutocomplete }
                defaultValue={ [ "Administrators" ] }
                id="bulk-import-groups"
                inputLabel={ <label htmlFor="bulk-import-groups">Groups</label> }
                multiple
                options={ [ "Administrators", "Developers" ] }
                textFieldProps={ { placeholder: "Select groups" } }
            />
        );

        const input: HTMLInputElement = screen.getByRole<HTMLInputElement>("combobox", { name: "Groups" });

        expect(screen.getByText("Administrators")).toBeInTheDocument();

        fireEvent.focus(input);
        fireEvent.keyDown(input, { key: "Backspace" });

        expect(screen.queryByText("Administrators")).not.toBeInTheDocument();
    });
});
