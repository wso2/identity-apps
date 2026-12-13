/**
 * Copyright (c) 2026, WSO2 LLC. (https://www.wso2.com).
 *
 * WSO2 LLC. licenses this file to you under the Apache License,
 * Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License. You may obtain a copy of the License at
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

import { act, fireEvent, render, screen, within } from "@testing-library/react";
import React from "react";
import { Menu } from "semantic-ui-react";
import { Mock, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import TenantDropdown from "../tenant-dropdown";
import { TenantInfo, TenantRequestResponse } from "../../../models";

interface MockSessionInterface {
    canSetDefault: boolean;
    enabled: boolean;
    privileged: boolean;
}

interface MocksInterface {
    dispatch: Mock<(_action: { type: string; payload?: object }) => void>;
    fetchPage: Mock<(_attributes: string, _limit: number, _offset: number) => Promise<TenantRequestResponse>>;
    makeDefault: Mock<(_domain: string) => Promise<{ status: number }>>;
    session: MockSessionInterface;
    switchTenant: Mock<(_domain: string, _consoleHostname?: string) => void>;
}

const { fetchPage, switchTenant, dispatch, makeDefault, session }: MocksInterface = vi.hoisted((): MocksInterface => ({
    dispatch: vi.fn(),
    fetchPage: vi.fn(),
    makeDefault: vi.fn(),
    session: { canSetDefault: false, enabled: true, privileged: false },
    switchTenant: vi.fn()
}));

vi.mock("@asgardeo/auth-react", () => ({
    AsgardeoSPAClient: { getInstance: () => ({ getDecodedIDToken: async () => ({ org_handle: "tenant-01.example" }) }) }
}));
vi.mock("@wso2is/access-control", () => ({
    FeatureStatus: { DISABLED: "DISABLED" },
    useCheckFeatureStatus: () => session.enabled ? "ENABLED" : "DISABLED",
    useRequiredScopes: () => false
}));
vi.mock("@wso2is/admin.core.v1/configs/ui", () => ({ getMiscellaneousIcons: () => ({}) }));
vi.mock("@wso2is/admin.core.v1/constants/app-constants", () => ({ AppConstants: {} }));
vi.mock("@wso2is/admin.core.v1/helpers/history", () => ({ history: {} }));
vi.mock("@wso2is/admin.extensions.v1", () => ({ organizationConfigs: { showOrganizationDropdown: true } }));
vi.mock("@wso2is/admin.organizations.v1/hooks/use-get-organization-type", () => ({
    useGetCurrentOrganizationType: () => ({
        isSuperOrganization: () => false,
        organizationType: "FIRST_LEVEL_ORGANIZATION"
    })
}));
vi.mock("@wso2is/core/helpers", () => ({
    isFeatureEnabled: (_config: unknown, feature: string): boolean =>
        session.canSetDefault && feature === "tenants.add.tenant.from.dropdown"
}));
vi.mock("@wso2is/core/models", () => ({ AlertLevels: { ERROR: "error" } }));
vi.mock("@wso2is/core/store", () => ({
    addAlert: (alert: object) => ({ payload: alert, type: "alert" }),
    setTenants: () => ({ type: "tenants" })
}));
vi.mock("@wso2is/react-components", () => ({ Button: () => null, GenericIcon: () => null }));
vi.mock("react-i18next", () => ({ useTranslation: () => ({ t: (key: string) => key.split(".").pop() }) }));
vi.mock("react-redux", () => ({
    useDispatch: () => dispatch,
    useSelector: (select: (_state: unknown) => unknown): unknown => select({
        auth: { isPrivilegedUser: session.privileged, tenantDomain: "tenant-01.example" },
        config: { deployment: {}, ui: { features: { organizations: {}, tenants: {} } } }
    })
}));
vi.mock("../../../api", (): { getAssociatedTenants: MocksInterface["fetchPage"];
    makeTenantDefault: MocksInterface["makeDefault"] } => ({
    getAssociatedTenants: fetchPage, makeTenantDefault: makeDefault
}));
vi.mock("../../../api/use-get-deployment-units", () => ({ default: () => ({}) }));
vi.mock("../../../utils", () => ({ handleTenantSwitch: switchTenant }));
vi.mock("../../add-modal", () => ({ AddTenantWizard: () => null }));

interface PageRequestInterface {
    offset: number;
    reject: (_error: object) => void;
    resolve: (_response: TenantRequestResponse) => void;
}

const tenants: TenantInfo[] = Array.from({ length: 35 }, (_value: unknown, index: number): TenantInfo => ({
    associationType: "OWNER",
    default: index === 0,
    domain: `tenant-${String(index + 1).padStart(2, "0")}.example`,
    id: String(index + 1)
}));
const requests: PageRequestInterface[] = [];

const expectOffsets: (..._offsets: number[]) => void = (...offsets: number[]): void => {
    expect(fetchPage.mock.calls).toEqual(offsets.map((offset: number): [null, number, number] => [ null, 15, offset ]));
};

const reply: (_records?: TenantInfo[]) => Promise<void> = async (records?: TenantInfo[]): Promise<void> => {
    const request: PageRequestInterface = requests.shift();
    const result: TenantInfo[] = records ?? tenants.slice(request.offset, request.offset + 15);

    await act(async (): Promise<void> => {
        request.resolve({
            associatedTenants: result,
            count: result.length,
            startIndex: request.offset,
            totalResults: tenants.length
        });
    });
};

const fail: () => Promise<void> = async (): Promise<void> => {
    const request: PageRequestInterface = requests.shift();

    await act(async (): Promise<void> => {
        request.reject({ description: "Temporary failure" });
    });
};

const mount: () => void = (): void => {
    render(<Menu><TenantDropdown dropdownTrigger={ <span>Workspace</span> } /></Menu>);
};

const openMenu: () => void = (): void => {
    fireEvent.click(screen.getByText("Workspace"));
};
const list: () => HTMLElement = (): HTMLElement => screen.getByRole("listbox").querySelector(".tenants-list");
const search: (_query: string) => void = (query: string): void => {
    fireEvent.change(screen.getByPlaceholderText("placeholder"), { target: { value: query } });
};

const pageWithDomain: (_offset: number, _domain: string) => TenantInfo[] =
    (offset: number, domain: string): TenantInfo[] => [
        { ...tenants[offset], domain }, ...tenants.slice(offset + 1, offset + 15)
    ];

const defaultOption: () => HTMLElement = (): HTMLElement =>
    screen.getByText("makeDefaultOrganization").closest("[role=option]");

const start: (_records?: TenantInfo[]) => Promise<void> = async (records?: TenantInfo[]): Promise<void> => {
    mount();
    await reply(records);
    openMenu();
    fireEvent.click(screen.getByText("tenantSwitchHeader"));
};

const reachScrollThreshold: () => Promise<void> = async (): Promise<void> => {
    const element: HTMLElement = list();

    Object.defineProperties(element, {
        clientHeight: { configurable: true, value: 200 },
        scrollHeight: { configurable: true, value: 400 },
        scrollTop: { configurable: true, value: 200 }
    });
    await act(async (): Promise<void> => {
        fireEvent.scroll(element);
        await vi.advanceTimersByTimeAsync(200);
    });
};

describe("tenant switcher pagination", (): void => {
    beforeEach((): void => {
        vi.useFakeTimers();
        vi.stubGlobal("AppUtils", { getConfig: () => ({}) });
        vi.clearAllMocks();
        makeDefault.mockResolvedValue({ status: 200 });
        session.canSetDefault = false;
        session.enabled = true;
        session.privileged = false;
        requests.length = 0;
        fetchPage.mockImplementation((
            _attributes: string, _limit: number, offset: number
        ): Promise<TenantRequestResponse> =>
            new Promise<TenantRequestResponse>((
                resolve: PageRequestInterface["resolve"],
                reject: PageRequestInterface["reject"]
            ): void => {
                expect(requests).toHaveLength(0);
                requests.push({ offset, reject, resolve });
            }));
    });

    afterEach((): void => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    it("loads the initial 15, excludes the current tenant, and selects another tenant", async (): Promise<void> => {
        await start();
        expectOffsets(0);
        expect(within(list()).queryByText("tenant-01.example")).not.toBeInTheDocument();
        expect(within(list()).getByText("tenant-15.example")).toBeVisible();
        expect(within(list()).queryByText("tenant-16.example")).not.toBeInTheDocument();
        fireEvent.click(within(list()).getByText("tenant-02.example"));
        expect(switchTenant).toHaveBeenCalledExactlyOnceWith("tenant-02.example", undefined);
    });

    it("recognizes the current default and reopens on the organization menu after blur", async (): Promise<void> => {
        session.canSetDefault = true;
        await start();
        fireEvent.blur(screen.getByRole("listbox"));
        expect(screen.getByRole("listbox")).toHaveAttribute("aria-expanded", "false");
        openMenu();
        expect(screen.queryByPlaceholderText("placeholder")).not.toBeInTheDocument();
        expect(screen.getByText("makeDefaultOrganization").closest("[aria-disabled]"))
            .toHaveAttribute("aria-disabled", "true");
        expectOffsets(0);
    });

    it("finds a normalized first-page match and restores the list on clear", async (): Promise<void> => {
        await start();
        search("  TENANT-07  ");
        expect(within(list()).getByText("tenant-07.example")).toBeVisible();
        expect(within(list()).queryByText("tenant-08.example")).not.toBeInTheDocument();
        expectOffsets(0, 15);
        await reply();
        await reply();
        expectOffsets(0, 15, 30);
        search("");
        expect(within(list()).getByText("tenant-08.example")).toBeVisible();
        expectOffsets(0, 15, 30);
    });

    it("keeps searching after a second-page match and stops at the final page", async (): Promise<void> => {
        await start();
        search("tenant-17");
        expectOffsets(0, 15);
        await reply();
        expect(within(list()).getByText("tenant-17.example")).toBeVisible();
        expectOffsets(0, 15, 30);
        await reply();
        expectOffsets(0, 15, 30);
    });

    it("finds the exact tenant after a short list with one earlier partial match", async (): Promise<void> => {
        await start();
        search("target.example");
        await reply(pageWithDomain(15, "other-target.example"));
        expect(within(list()).getByText("other-target.example")).toBeVisible();
        expect(within(list()).queryByText("target.example")).not.toBeInTheDocument();
        expect(within(list()).getByText("common:loading...")).toBeVisible();
        expectOffsets(0, 15, 30);
        await reply(pageWithDomain(30, "target.example"));
        expect(within(list()).getByText("other-target.example")).toBeVisible();
        expect(within(list()).getByText("target.example")).toBeVisible();
        expect(within(list()).queryByText("common:loading...")).not.toBeInTheDocument();
        expectOffsets(0, 15, 30);
    });

    it("finds later matches even when the intermediate page adds no results", async (): Promise<void> => {
        await start(pageWithDomain(0, tenants[0].domain).map((tenant: TenantInfo, index: number): TenantInfo =>
            index === 1 ? { ...tenant, domain: "first-target.example" } : tenant));
        search("target.example");
        expect(within(list()).getByText("first-target.example")).toBeVisible();
        expectOffsets(0, 15);
        await reply();
        expectOffsets(0, 15, 30);
        await reply(pageWithDomain(30, "target.example"));
        expect(within(list()).getByText("first-target.example")).toBeVisible();
        expect(within(list()).getByText("target.example")).toBeVisible();
    });

    it("preserves a successful make-default choice when an older page finishes", async (): Promise<void> => {
        session.canSetDefault = true;
        await start(tenants.slice(0, 15).map((tenant: TenantInfo, index: number): TenantInfo =>
            ({ ...tenant, default: index === 1 })));
        await reachScrollThreshold();
        expectOffsets(0, 15);
        fireEvent.click(screen.getByText("backButton"));
        await act(async (): Promise<void> => {
            fireEvent.click(defaultOption());
        });
        expect(makeDefault).toHaveBeenCalledExactlyOnceWith("tenant-01.example");
        openMenu();
        expect(defaultOption()).toHaveAttribute("aria-disabled", "true");
        await reply();
        expect(defaultOption()).toHaveAttribute("aria-disabled", "true");
    });

    it("discovers an initially unknown default tenant on a later page", async (): Promise<void> => {
        session.canSetDefault = true;
        await start(tenants.slice(1, 16));
        await reachScrollThreshold();
        expectOffsets(0, 15);
        await reply([ tenants[0], ...tenants.slice(16, 30) ]);
        fireEvent.click(screen.getByText("backButton"));
        expect(defaultOption()).toHaveAttribute("aria-disabled", "true");
        expect(makeDefault).not.toHaveBeenCalled();
    });

    it("continues to the final partial page for a third-page match", async (): Promise<void> => {
        await start();
        search("tenant-34");
        await reply();
        expectOffsets(0, 15, 30);
        await reply();
        expect(within(list()).getByText("tenant-34.example")).toBeVisible();
        expectOffsets(0, 15, 30);
    });

    it("shows loading until the last page returns, then shows the empty state", async (): Promise<void> => {
        await start();
        search("missing");
        expect(within(list()).getByText("common:loading...")).toBeVisible();
        expect(within(list()).queryByText("emptyResultMessage")).not.toBeInTheDocument();
        await reply();
        expect(within(list()).getByText("common:loading...")).toBeVisible();
        expect(within(list()).queryByText("emptyResultMessage")).not.toBeInTheDocument();
        await reply();
        expect(within(list()).getByText("emptyResultMessage")).toBeVisible();
        expect(within(list()).queryByText("common:loading...")).not.toBeInTheDocument();
        expectOffsets(0, 15, 30);
    });

    it("stops on an empty page even if the reported total has not caught up", async (): Promise<void> => {
        await start();
        search("missing");
        await reply([]);
        expect(within(list()).getByText("emptyResultMessage")).toBeVisible();
        expectOffsets(0, 15);
    });

    it("loads successive pages by scrolling without a query", async (): Promise<void> => {
        await start();
        await reachScrollThreshold();
        expectOffsets(0, 15);
        await reply();
        await reachScrollThreshold();
        expectOffsets(0, 15, 30);
        await reply();
        expect(within(list()).getByText("tenant-35.example")).toBeVisible();
    });

    it("does not overlap an automatic page request with manual scrolling", async (): Promise<void> => {
        await start();
        search("tenant-34");
        search("");
        await reachScrollThreshold();
        expectOffsets(0, 15);
        await reply();
        await reachScrollThreshold();
        expectOffsets(0, 15, 30);
    });

    it("retries the failed page once and shows the match after success", async (): Promise<void> => {
        await start();
        search("tenant-17");
        await fail();
        expectOffsets(0, 15, 15);
        await reply();
        expect(within(list()).getByText("tenant-17.example")).toBeVisible();
        expectOffsets(0, 15, 15, 30);
        await reply();
        expectOffsets(0, 15, 15, 30);
    });

    it("stops retrying after the second failure and preserves error notifications", async (): Promise<void> => {
        await start();
        search("tenant-17");
        await fail();
        await fail();
        expect(within(list()).getByText("emptyResultMessage")).toBeVisible();
        expectOffsets(0, 15, 15);
        expect(dispatch.mock.calls.filter(([ action ]: [{ type: string }]): boolean =>
            action.type === "alert")).toHaveLength(2);
    });

    it("does not let scrolling bypass the retry limit when partial matches remain", async (): Promise<void> => {
        await start([ tenants[0], { ...tenants[1], domain: "first-target.example" }, ...tenants.slice(2, 15) ]);
        search("target.example");
        await fail();
        await fail();
        expect(within(list()).getByText("first-target.example")).toBeVisible();
        expect(within(list()).queryByText("common:loading...")).not.toBeInTheDocument();
        await reachScrollThreshold();
        expectOffsets(0, 15, 15);
    });

    it("follows only the newest search when an older request succeeds", async (): Promise<void> => {
        await start();
        search("tenant-17");
        search("tenant-34");
        await reply();
        expect(within(list()).queryByText("tenant-17.example")).not.toBeInTheDocument();
        expectOffsets(0, 15, 30);
        await reply();
        expect(within(list()).getByText("tenant-34.example")).toBeVisible();
    });

    it("does not continue the old search when cleared during a request", async (): Promise<void> => {
        await start();
        search("tenant-34");
        search("");
        await reply();
        expect(within(list()).getByText("tenant-02.example")).toBeVisible();
        expect(within(list()).getByText("tenant-17.example")).toBeVisible();
        expectOffsets(0, 15);
    });

    it("does not continue the search after the dropdown is closed", async (): Promise<void> => {
        await start();
        search("tenant-34");
        openMenu();
        await reply();
        expectOffsets(0, 15);
        openMenu();
        expect(screen.queryByPlaceholderText("placeholder")).not.toBeInTheDocument();
    });

    it("does not spend the new retry allowance when returning to the same query", async (): Promise<void> => {
        await start();
        search("tenant-17");
        search("tenant-34");
        search("tenant-17");
        await fail();
        await fail();
        expectOffsets(0, 15, 15, 15);
        await reply();
        expect(within(list()).getByText("tenant-17.example")).toBeVisible();
        expectOffsets(0, 15, 15, 15, 30);
        await reply();
    });

    it.each([ "disabled feature", "privileged user" ])("does not fetch associations for a %s",
        async (reason: string): Promise<void> => {
            session.enabled = reason !== "disabled feature";
            session.privileged = reason === "privileged user";
            mount();
            await act(async (): Promise<void> => {});
            openMenu();
            expect(screen.queryByText("tenantSwitchHeader")).not.toBeInTheDocument();
            expectOffsets();
        });

    it("does not automatically retry a failed manual scroll", async (): Promise<void> => {
        await start();
        await reachScrollThreshold();
        await fail();
        expectOffsets(0, 15);
        search("tenant-17");
        await fail();
        expectOffsets(0, 15, 15, 15);
        await reply();
        expect(within(list()).getByText("tenant-17.example")).toBeVisible();
        expectOffsets(0, 15, 15, 15, 30);
        await reply();
    });
});
