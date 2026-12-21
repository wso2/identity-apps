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

import ReduxStoreStateMock from "@wso2is/unit-testing/__mocks__/redux/redux-store-state";
import { RenderResult, render, screen } from "@wso2is/unit-testing/utils";
import React from "react";
import { describe, expect, it, vi } from "vitest";
import { LogType, RemoteLogPublishingConfigurationInterface } from "../../models/remote-log-publishing";
import RemoteLoggingConfigForm from "../remote-logging-config-form";
import type {} from "@testing-library/jest-dom/vitest";

vi.mock("../../api/update-remote-log-publishing-configuration", () => ({
    default: vi.fn(() => Promise.resolve())
}));

vi.mock("../../api/restore-remote-log-publishing-configuration", () => ({
    default: vi.fn(() => Promise.resolve())
}));

vi.mock("../../api/use-test-log-publishing-configuration", () => ({
    default: () => ({ isLoading: false, mutate: vi.fn() })
}));

const COMPONENT_ID: string = "remote-logging-config-form";

const configuration: RemoteLogPublishingConfigurationInterface = {
    connectTimeoutMillis: 1000,
    logType: LogType.AUDIT,
    password: "********",
    publishInterval: 15,
    url: "https://logs.example.com/ingest",
    username: "publisher",
    verifyHostname: true
} as RemoteLogPublishingConfigurationInterface;

const remoteLoggingScopes: Record<string, string[]> = {
    create: [ "internal_config_mgt_add" ],
    delete: [ "internal_config_mgt_delete" ],
    feature: [],
    read: [ "internal_config_mgt_view" ],
    update: [ "internal_config_mgt_update" ]
};

const renderForm = (
    allowedScopes: string,
    scopes: Record<string, string[]>,
    initialData: RemoteLogPublishingConfigurationInterface = configuration
): RenderResult =>
    render(
        <RemoteLoggingConfigForm
            logType={ LogType.AUDIT }
            initialData={ initialData }
            isLoading={ false }
            mutateRemoteLoggingRequest={ vi.fn() }
        />,
        {
            allowedScopes,
            initialState: {
                ...ReduxStoreStateMock,
                config: {
                    ...ReduxStoreStateMock.config,
                    ui: {
                        ...ReduxStoreStateMock.config.ui,
                        features: {
                            ...ReduxStoreStateMock.config.ui.features,
                            remoteLogging: {
                                disabledFeatures: [],
                                enabled: false,
                                scopes
                            }
                        }
                    }
                }
            }
        }
    );

const getInput = (container: HTMLElement, name: string): HTMLInputElement =>
    container.querySelector(`input[name="${ name }"]`) as HTMLInputElement;

const notConfigured: RemoteLogPublishingConfigurationInterface = {} as RemoteLogPublishingConfigurationInterface;

const VIEW: string = "internal_login internal_config_mgt_view";

/**
 * Asserts which of the form's actions are offered to the user.
 *
 * @param container - Rendered container.
 * @param actions - Expected state of each action.
 */
const expectActions = (
    container: HTMLElement,
    { editable, test, restore }: { editable: boolean, test: boolean, restore: boolean }
): void => {
    if (editable) {
        expect(getInput(container, "url")).not.toHaveAttribute("readonly");
        expect(getInput(container, "verifyHostname")).not.toBeDisabled();
        expect(screen.getByTestId(`${ COMPONENT_ID }-submit-button`)).toBeInTheDocument();
    } else {
        [ "url", "publishInterval", "connectTimeoutMillis", "username", "password" ].forEach((name: string) => {
            expect(getInput(container, name)).toHaveAttribute("readonly");
        });
        expect(getInput(container, "verifyHostname")).toBeDisabled();
        expect(screen.queryByTestId(`${ COMPONENT_ID }-submit-button`)).not.toBeInTheDocument();
    }

    if (test) {
        expect(screen.getByTestId(`${ COMPONENT_ID }-test-button`)).toBeInTheDocument();
    } else {
        expect(screen.queryByTestId(`${ COMPONENT_ID }-test-button`)).not.toBeInTheDocument();
    }

    if (restore) {
        expect(screen.getByTestId(`${ COMPONENT_ID }-danger-zone`)).toBeInTheDocument();
    } else {
        expect(screen.queryByTestId(`${ COMPONENT_ID }-danger-zone`)).not.toBeInTheDocument();
    }
};

describe("RemoteLoggingConfigForm", () => {
    it("is read-only for a user who can only view the configuration", () => {
        const { container } = renderForm(VIEW, remoteLoggingScopes);

        expectActions(container, { editable: false, restore: false, test: false });
    });

    it("is read-only for a view-only user when nothing is configured yet", () => {
        const { container } = renderForm(VIEW, remoteLoggingScopes, notConfigured);

        expectActions(container, { editable: false, restore: false, test: false });
    });

    it("lets a user with the create scope save a new configuration", () => {
        const { container } = renderForm(`${ VIEW } internal_config_mgt_add`, remoteLoggingScopes, notConfigured);

        expectActions(container, { editable: true, restore: false, test: false });
    });

    it("does not let a user with only the create scope change an existing configuration", () => {
        const { container } = renderForm(`${ VIEW } internal_config_mgt_add`, remoteLoggingScopes);

        expectActions(container, { editable: false, restore: false, test: false });
    });

    it("lets a user with the update scope change and test an existing configuration", () => {
        const { container } = renderForm(`${ VIEW } internal_config_mgt_update`, remoteLoggingScopes);

        expectActions(container, { editable: true, restore: false, test: true });
    });

    it("does not let a user with only the update scope save a new configuration", () => {
        const { container } = renderForm(`${ VIEW } internal_config_mgt_update`, remoteLoggingScopes, notConfigured);

        expect(getInput(container, "url")).toHaveAttribute("readonly");
        expect(screen.queryByTestId(`${ COMPONENT_ID }-submit-button`)).not.toBeInTheDocument();
    });

    it("lets a user with only the delete scope restore the defaults", () => {
        const { container } = renderForm(`${ VIEW } internal_config_mgt_delete`, remoteLoggingScopes);

        expectActions(container, { editable: false, restore: true, test: false });
    });

    it("stays fully editable when no remote logging scopes are configured", () => {
        const { container } = renderForm("internal_login", {
            create: [],
            delete: [],
            feature: [],
            read: [],
            update: []
        });

        expectActions(container, { editable: true, restore: true, test: true });
    });
});
