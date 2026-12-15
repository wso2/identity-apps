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

import { act, renderHook } from "@testing-library/react";
import { AuthenticationSequenceInterface } from "@wso2is/admin.applications.v1/models/application";
import { ConnectionInterface } from "@wso2is/admin.connections.v1/models/connection";
import { Mock, beforeEach, describe, expect, it, vi } from "vitest";
import useConnectionsAddedForGroupMapping from "../use-connections-added-for-group-mapping";

const { useConnectionsForGroupMappingMock } = vi.hoisted(() => ({
    useConnectionsForGroupMappingMock: vi.fn()
}));

vi.mock("@wso2is/admin.connections.v1/hooks/use-connections-for-group-mapping", () => ({
    default: useConnectionsForGroupMappingMock
}));

vi.mock("@wso2is/admin.core.v1/hooks/use-ui-configs", () => ({
    default: () => ({ UIConfig: { platformIdentityProviderName: "Platform IdP" } })
}));

const flowWith = (...idps: string[]): AuthenticationSequenceInterface => ({
    steps: [ {
        id: 1,
        options: idps.map((idp: string) => ({ authenticator: "OpenIDConnectAuthenticator", idp }))
    } ]
});

const lastCheckedNames = (): string[] => (useConnectionsForGroupMappingMock as Mock).mock.lastCall[ 0 ];

describe("useConnectionsAddedForGroupMapping", () => {
    beforeEach(() => {
        useConnectionsForGroupMappingMock.mockReset().mockImplementation((names: string[]) => ({
            data: names.map((name: string): ConnectionInterface => ({ name })),
            isLoading: false
        }));
    });

    it("checks nothing until the flow is updated", () => {
        const { result } = renderHook(() => useConnectionsAddedForGroupMapping(flowWith("Okta")));

        expect(lastCheckedNames()).toEqual([]);
        expect(result.current.connections).toEqual([]);
    });

    it("checks only the connections the update added", () => {
        const { result, rerender } = renderHook(
            ({ flow }: { flow: AuthenticationSequenceInterface }) => useConnectionsAddedForGroupMapping(flow),
            { initialProps: { flow: flowWith("Okta", "Platform IdP") } }
        );

        act(() => result.current.onUpdate());
        rerender({ flow: flowWith("Okta", "Platform IdP", "Azure AD") });

        expect(lastCheckedNames()).toEqual([ "Azure AD" ]);
        expect(result.current.connections).toEqual([ { name: "Azure AD" } ]);
    });

    it("forgets the update when dismissed", () => {
        const { result, rerender } = renderHook(
            ({ flow }: { flow: AuthenticationSequenceInterface }) => useConnectionsAddedForGroupMapping(flow),
            { initialProps: { flow: flowWith() } }
        );

        act(() => result.current.onUpdate());
        rerender({ flow: flowWith("Azure AD") });
        act(() => result.current.dismiss());

        expect(lastCheckedNames()).toEqual([]);
    });
});
