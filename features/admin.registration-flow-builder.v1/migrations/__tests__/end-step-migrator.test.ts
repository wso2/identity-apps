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

import { ResourceTypes } from "@wso2is/admin.flow-builder-core.v1/models/resources";
import {
    StaticStepTypes,
    Step,
    StepCategories,
    StepTypes
} from "@wso2is/admin.flow-builder-core.v1/models/steps";
import { describe, expect, it } from "vitest";
import RegistrationFlowExecutorConstants from "../../constants/registration-flow-executor-constants";
import { RegistrationFlow } from "../../models/flow";
import endStepMigrator from "../migrators/end-step-migrator";

const createStep = (overrides: Partial<Step>): Step => {
    const { data, ...rest } = overrides;

    return {
        __generationMeta__: {},
        category: StepCategories.Workflow,
        config: {},
        data: { components: [], ...(data ?? {}) },
        deletable: false,
        deprecated: false,
        display: { image: "", label: "", showOnResourcePanel: false },
        id: "step",
        position: { x: 0, y: 0 },
        resourceType: ResourceTypes.Step,
        size: { height: 100, width: 100 },
        type: StepTypes.View,
        version: "0.1.0",
        ...rest
    };
};

describe("endStepMigrator", () => {
    it("moves an END step using the user provisioning executor to the dispatch executor", () => {
        const flow: RegistrationFlow = {
            steps: [
                createStep({
                    data: {
                        action: {
                            executor: {
                                meta: { roleIds: JSON.stringify([ "role-1" ]) },
                                name: RegistrationFlowExecutorConstants.USER_PROVISIONING_EXECUTOR
                            },
                            next: "END",
                            type: "EXECUTOR"
                        }
                    },
                    id: "END",
                    type: StepTypes.End
                })
            ]
        };

        const migratedFlow: RegistrationFlow = endStepMigrator(flow);

        expect(migratedFlow.steps[0].data.action.executor).toEqual({
            meta: { roleIds: JSON.stringify([ "role-1" ]) },
            name: RegistrationFlowExecutorConstants.PROVISIONING_DISPATCH_EXECUTOR
        });
    });

    it("leaves an END step with another executor unchanged", () => {
        const flow: RegistrationFlow = {
            steps: [
                createStep({
                    data: { action: { executor: { name: "CustomExecutor" } } },
                    id: "END",
                    type: StepTypes.End
                })
            ]
        };

        expect(endStepMigrator(flow)).toBe(flow);
    });

    it("migrates a USER_ONBOARD step to the dispatch END step and updates navigation", () => {
        const flow: RegistrationFlow = {
            steps: [
                createStep({
                    data: {
                        components: [ {
                            action: { next: StaticStepTypes.UserOnboard },
                            id: "button"
                        } ]
                    },
                    id: "view"
                }),
                createStep({
                    id: StaticStepTypes.UserOnboard,
                    type: StaticStepTypes.UserOnboard
                })
            ]
        };

        const migratedFlow: RegistrationFlow = endStepMigrator(flow);
        const endStep: Step = migratedFlow.steps[1];

        expect(endStep.type).toBe(StepTypes.End);
        expect(endStep.data.action.executor.name).toBe(
            RegistrationFlowExecutorConstants.PROVISIONING_DISPATCH_EXECUTOR);
        expect(migratedFlow.steps[0].data.components[0].action.next).toBe(StepTypes.End);
    });
});
