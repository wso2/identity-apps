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

import { fireEvent, render, screen } from "@wso2is/unit-testing/utils";
import React, { ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";
import ProfileDetailsPage from "../components/profile";
import "@testing-library/jest-dom";

const PROFILE_ID: string = "ffc5acae-59b7-4ed6-82a0-f0677ee3f58c";

vi.mock("../hooks/use-profiles", () => ({
    useCDSProfileDetails: () => ({
        data: {
            identity_attributes: { email: "jane@example.com" },
            meta: {
                created_at: "2026-12-08T09:00:00Z",
                updated_at: "2026-12-08T09:00:00Z"
            },
            profile_id: PROFILE_ID,
            user_id: "ae793e47-2448-4e1e-bb36-58f9b6048c54"
        },
        error: undefined,
        isLoading: false
    })
}));

vi.mock("../api/profiles", () => ({
    deleteCDSProfile: vi.fn()
}));

vi.mock("@wso2is/admin.core.v1/components/monaco-editor/monaco-editor", () => ({
    default: ({ value }: { value: string }): ReactElement => <pre data-componentid="profile-json">{ value }</pre>
}));

const PAGE: string = "cds-profile-details";
const EXPORT_LABEL: string = "customerDataService:profiles.details.profileData.actions.export";

const renderPage = (): void => {
    render(
        <ProfileDetailsPage
            match={ { isExact: true, params: { id: PROFILE_ID }, path: "", url: "" } }
            history={ { push: vi.fn() } as any }
            location={ {} as any }
        />
    );
};

const byComponentId = (id: string): Element | null => document.querySelector(`[data-componentid="${ id }"]`);

describe("ProfileDetailsPage", () => {

    it("offers View but no Export for the profile data", () => {
        renderPage();

        expect(byComponentId(`${ PAGE }-profile-data-view-button`)).toBeInTheDocument();
        expect(byComponentId(`${ PAGE }-profile-data-export-button`)).not.toBeInTheDocument();
        expect(screen.queryByText(EXPORT_LABEL)).not.toBeInTheDocument();
    });

    it("shows the profile data with Copy but no Export in the viewer", async () => {
        renderPage();

        fireEvent.click(byComponentId(`${ PAGE }-profile-data-view-button`));

        expect(await screen.findByTestId("profile-json")).toHaveTextContent(PROFILE_ID);
        expect(byComponentId(`${ PAGE }-profile-data-viewer-copy-button`)).toBeInTheDocument();
        expect(byComponentId(`${ PAGE }-profile-data-viewer-close-button`)).toBeInTheDocument();
        expect(byComponentId(`${ PAGE }-profile-data-viewer-download-button`)).not.toBeInTheDocument();
        expect(screen.queryByText(EXPORT_LABEL)).not.toBeInTheDocument();
    });
});
