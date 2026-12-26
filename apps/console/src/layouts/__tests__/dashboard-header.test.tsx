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

import { fireEvent, render, screen } from "@testing-library/react";
import Header from "@wso2is/admin.core.v1/components/header";
import UserPreferencesProvider from "@wso2is/common.ui.v1/providers/user-preferences-provider";
import React, { ComponentProps, ReactElement } from "react";
import { Link, MemoryRouter, Route, RouteComponentProps } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import DashboardHeader from "../dashboard-header";

vi.mock("@wso2is/admin.core.v1/components/header", () => ({
    default: vi.fn(({ copilotToggle, onCollapsibleHamburgerClick }: ComponentProps<typeof Header>): ReactElement => (
        <>
            <button onClick={ onCollapsibleHamburgerClick }>Menu</button>
            { copilotToggle && (
                <button aria-pressed={ copilotToggle.isActive } onClick={ copilotToggle.onClick }>Copilot</button>
            ) }
        </>
    ))
}));

describe("DashboardHeader", () => {
    afterEach(() => {
        vi.clearAllMocks();
        localStorage.removeItem("user-preferences");
    });

    it("skips header renders when navigating between dashboard routes", () => {
        const onToggle: () => void = vi.fn();

        render(
            <UserPreferencesProvider userId="test">
                <MemoryRouter initialEntries={ [ "/users" ] }>
                    <Route render={ ({ location }: RouteComponentProps) => (
                        <>
                            <DashboardHeader showCopilot isCopilotVisible={ false } onCopilotToggle={ onToggle } />
                            <Link to="/groups">Groups</Link>
                            <span>{ location.pathname }</span>
                        </>
                    ) } />
                </MemoryRouter>
            </UserPreferencesProvider>
        );

        expect(screen.getByText("/users")).toBeInTheDocument();
        fireEvent.click(screen.getByRole("link", { name: "Groups" }));
        expect(screen.getByText("/groups")).toBeInTheDocument();
        expect(Header).toHaveBeenCalledTimes(1);
    });

    it("uses the latest sidebar preference on consecutive menu clicks", () => {
        render(
            <UserPreferencesProvider userId="test">
                <DashboardHeader showCopilot={ false } isCopilotVisible={ false } onCopilotToggle={ vi.fn() } />
            </UserPreferencesProvider>
        );

        const menu: HTMLElement = screen.getByRole("button", { name: "Menu" });

        fireEvent.click(menu);
        expect(JSON.parse(localStorage.getItem("user-preferences")).test.leftNavbarCollapsed).toBe(true);
        fireEvent.click(menu);
        expect(JSON.parse(localStorage.getItem("user-preferences")).test.leftNavbarCollapsed).toBe(false);
    });

    it("updates Copilot availability, panel state and the toggle callback", () => {
        const onToggle: () => void = vi.fn();
        const { rerender } = render(
            <UserPreferencesProvider userId="test">
                <DashboardHeader showCopilot={ false } isCopilotVisible={ false } onCopilotToggle={ vi.fn() } />
            </UserPreferencesProvider>
        );

        expect(screen.queryByRole("button", { name: "Copilot" })).not.toBeInTheDocument();
        rerender(
            <UserPreferencesProvider userId="test">
                <DashboardHeader showCopilot isCopilotVisible onCopilotToggle={ onToggle } />
            </UserPreferencesProvider>
        );

        const copilot: HTMLElement = screen.getByRole("button", { name: "Copilot" });

        expect(copilot).toHaveAttribute("aria-pressed", "true");
        fireEvent.click(copilot);
        expect(onToggle).toHaveBeenCalledTimes(1);
    });
});
