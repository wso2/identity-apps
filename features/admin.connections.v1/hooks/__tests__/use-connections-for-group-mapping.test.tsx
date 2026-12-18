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

import { renderHook, waitFor } from "@testing-library/react";
import React, { FunctionComponent, PropsWithChildren, ReactElement } from "react";
import { SWRConfig } from "swr";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ConnectionInterface } from "../../models/connection";
import useConnectionsForGroupMapping from "../use-connections-for-group-mapping";

const { getConnectionsMock, getConnectionDetailsMock, isTabEnabledForIdPMock, groupsConfig } = vi.hoisted(() => ({
    getConnectionDetailsMock: vi.fn(),
    getConnectionsMock: vi.fn(),
    groupsConfig: { enabled: true },
    isTabEnabledForIdPMock: vi.fn()
}));

vi.mock("react-redux", () => ({
    useSelector: (selector: (_state: unknown) => unknown) => selector({
        config: { ui: { features: { identityProviderGroups: groupsConfig } } }
    })
}));

vi.mock("@wso2is/admin.extensions.v1", () => ({
    identityProviderConfig: { editIdentityProvider: { isTabEnabledForIdP: isTabEnabledForIdPMock } }
}));

vi.mock("../../api/connections", () => ({
    getConnectionDetails: getConnectionDetailsMock,
    getConnections: getConnectionsMock
}));

const ORGANIZATION_SSO_ID: string = "T3JnYW5pemF0aW9uQXV0aGVudGljYXRvcg";

const connections: Record<string, ConnectionInterface> = {
    Google: { id: "google-id", name: "Google", templateId: "google-idp" },
    Okta: { id: "okta-id", name: "Okta", templateId: "enterprise-oidc-idp" },
    "Parent Org": {
        federatedAuthenticators: { defaultAuthenticatorId: ORGANIZATION_SSO_ID },
        id: "org-id",
        name: "Parent Org"
    }
};

const wrapper: FunctionComponent<PropsWithChildren> = ({ children }: PropsWithChildren): ReactElement => (
    <SWRConfig value={ { dedupingInterval: 0, provider: () => new Map() } }>{ children }</SWRConfig>
);

describe("useConnectionsForGroupMapping", () => {
    beforeEach(() => {
        groupsConfig.enabled = true;
        getConnectionsMock.mockReset().mockImplementation((_limit: number, _offset: number, filter: string) => {
            const name: string = filter.replace("name eq ", "");

            return Promise.resolve({ identityProviders: connections[name] ? [ connections[name] ] : [] });
        });
        getConnectionDetailsMock.mockReset().mockImplementation((id: string) => Promise.resolve(
            Object.values(connections).find((connection: ConnectionInterface) => connection.id === id)));
        isTabEnabledForIdPMock.mockReset().mockImplementation((templateId: string) =>
            templateId === "google-idp" ? false : undefined);
    });

    it("returns only the connections whose groups can be mapped", async () => {
        const { result } = renderHook(() => useConnectionsForGroupMapping([ "Okta", "Google", "Parent Org" ]),
            { wrapper });

        await waitFor(() => expect(result.current.data).toHaveLength(1));
        expect(result.current.data[ 0 ].name).toBe("Okta");
    });

    it("skips connections that can't be read", async () => {
        const { result } = renderHook(() => useConnectionsForGroupMapping([ "Okta", "Missing" ]), { wrapper });

        await waitFor(() => expect(result.current.data).toHaveLength(1));
        expect(result.current.data[ 0 ].name).toBe("Okta");
    });

    it("fetches nothing without connection names", () => {
        const { result } = renderHook(() => useConnectionsForGroupMapping([]), { wrapper });

        expect(result.current).toEqual({ data: [], isLoading: false });
        expect(getConnectionsMock).not.toHaveBeenCalled();
    });

    it("fetches nothing when connection groups are disabled", () => {
        groupsConfig.enabled = false;

        const { result } = renderHook(() => useConnectionsForGroupMapping([ "Okta" ]), { wrapper });

        expect(result.current.data).toEqual([]);
        expect(getConnectionsMock).not.toHaveBeenCalled();
    });
});
