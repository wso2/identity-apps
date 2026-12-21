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

import { AppConstants } from "@wso2is/admin.core.v1/constants/app-constants";
import { history } from "@wso2is/admin.core.v1/helpers/history";
import ReduxStoreStateMock from "@wso2is/unit-testing/__mocks__/redux/redux-store-state";
import { RenderResult, render, screen } from "@wso2is/unit-testing/utils";
import React, { ReactElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import useRemoteLogPublishingConfiguration from "../../api/use-remote-log-publishing-configuration";
import LogsPage from "../logs-page";
import LogsSettingsConfigurationPage from "../logs-settings-configuration-page";
import LogsSettingsPage from "../logs-settings-page";
import type {} from "@testing-library/jest-dom/vitest";

vi.mock("@wso2is/admin.core.v1/helpers/history", () => ({
    history: {
        location: { pathname: "/console/log-settings/audit" },
        push: vi.fn(),
        replace: vi.fn()
    }
}));

vi.mock("../../api/use-remote-log-publishing-configuration", () => ({
    default: vi.fn(() => ({ data: {}, isLoading: false, mutate: vi.fn() }))
}));

vi.mock("../../components/remote-logging-config-form", () => ({
    default: (): ReactElement => <div data-componentid="remote-logging-config-form-stub" />
}));

vi.mock("../diagnostic-logs-page", () => ({
    default: (): ReactElement => <div />
}));

vi.mock("../audit-logs-page", () => ({
    default: (): ReactElement => <div />
}));

const APPLICATION_VIEW_ONLY: string = "internal_login internal_application_mgt_view";
const CONFIG_VIEW: string = "internal_login internal_application_mgt_view internal_config_mgt_view";

const logsFeature: Record<string, unknown> = {
    disabledFeatures: [],
    enabled: false,
    scopes: {
        create: [],
        delete: [],
        feature: [],
        read: [],
        update: []
    }
};

const renderWithScopes = (ui: ReactElement, allowedScopes: string): RenderResult =>
    render(ui, {
        allowedScopes,
        initialState: {
            ...ReduxStoreStateMock,
            config: {
                ...ReduxStoreStateMock.config,
                ui: {
                    ...ReduxStoreStateMock.config.ui,
                    features: {
                        ...ReduxStoreStateMock.config.ui.features,
                        auditLogs: logsFeature,
                        diagnosticLogs: logsFeature,
                        remoteLogging: {
                            disabledFeatures: [],
                            enabled: false,
                            scopes: {
                                create: [ "internal_config_mgt_add" ],
                                delete: [ "internal_config_mgt_delete" ],
                                feature: [],
                                read: [ "internal_config_mgt_view" ],
                                update: [ "internal_config_mgt_update" ]
                            }
                        }
                    }
                }
            }
        }
    });

describe("Remote log publishing access", () => {
    beforeEach(() => {
        vi.mocked(history.replace).mockClear();
        vi.mocked(useRemoteLogPublishingConfiguration).mockClear();
    });

    it("hides the remote log publishing entry on the logs page without the read scope", () => {
        renderWithScopes(<LogsPage />, APPLICATION_VIEW_ONLY);

        expect(screen.queryByTestId("log-publish-configuration")).not.toBeInTheDocument();
    });

    it("shows the remote log publishing entry on the logs page with the read scope", () => {
        renderWithScopes(<LogsPage />, CONFIG_VIEW);

        expect(screen.getByTestId("log-publish-configuration")).toBeInTheDocument();
    });

    it("sends a user without the read scope from the log settings page back to logs", () => {
        renderWithScopes(<LogsSettingsPage />, APPLICATION_VIEW_ONLY);

        expect(screen.queryByTestId("logs-settings-page-grid")).not.toBeInTheDocument();
        expect(history.replace).toHaveBeenCalledWith(AppConstants.getPaths().get("LOGS"));
    });

    it("shows the log settings page with the read scope", () => {
        renderWithScopes(<LogsSettingsPage />, CONFIG_VIEW);

        expect(screen.getByTestId("logs-settings-page-grid")).toBeInTheDocument();
        expect(history.replace).not.toHaveBeenCalled();
    });

    it("does not fetch or render the configuration without the read scope", () => {
        renderWithScopes(<LogsSettingsConfigurationPage />, APPLICATION_VIEW_ONLY);

        expect(useRemoteLogPublishingConfiguration).toHaveBeenCalledWith(false, "AUDIT");
        expect(useRemoteLogPublishingConfiguration).not.toHaveBeenCalledWith(true, expect.anything());
        expect(screen.queryByTestId("remote-logging-config-form-stub")).not.toBeInTheDocument();
        expect(history.replace).toHaveBeenCalledWith(AppConstants.getPaths().get("LOGS"));
    });

    it("fetches and renders the configuration with the read scope", () => {
        renderWithScopes(<LogsSettingsConfigurationPage />, CONFIG_VIEW);

        expect(useRemoteLogPublishingConfiguration).toHaveBeenCalledWith(true, "AUDIT");
        expect(screen.getByTestId("remote-logging-config-form-stub")).toBeInTheDocument();
        expect(history.replace).not.toHaveBeenCalled();
    });
});
