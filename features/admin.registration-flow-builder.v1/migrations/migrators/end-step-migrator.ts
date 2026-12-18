/**
 * Copyright (c) 2025, WSO2 LLC. (https://www.wso2.com).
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

import { Element } from "@wso2is/admin.flow-builder-core.v1/models/elements";
import { StaticStepTypes, Step, StepTypes } from "@wso2is/admin.flow-builder-core.v1/models/steps";
import RegistrationFlowExecutorConstants from "../../constants/registration-flow-executor-constants";
import { RegistrationFlow } from "../../models/flow";
import defaultEndNodeTemplate from "../templates/default-end-node.json";

/**
 * Recursively updates navigation references from USER_ONBOARD to END in form components.
 *
 * @param components - Array of form components to update
 * @returns Updated components with navigation references changed
 */
const updateNavigationReferences = (components: Element[]): Element[] => {
    return components.map((component: Element) => {
        let updatedComponent: Element = { ...component };

        if (component.action && component.action.next === StaticStepTypes.UserOnboard) {
            updatedComponent = {
                ...updatedComponent,
                action: {
                    ...component.action,
                    next: StepTypes.End
                }
            };
        }

        if (component.components && Array.isArray(component.components)) {
            updatedComponent = {
                ...updatedComponent,
                components: updateNavigationReferences(component.components)
            };
        }

        return updatedComponent;
    });
};

/**
 * Moves an END step that still names the user provisioning executor to the provisioning dispatch executor.
 *
 * The dispatch executor provisions only the user when the flow collects no organization details, so it is safe
 * as the default END executor for every registration flow.
 *
 * @param step - Step to migrate
 * @returns The step with the dispatch executor, or the step unchanged
 */
const migrateProvisioningExecutor = (step: Step): Step => {
    const executor: Record<string, unknown> | undefined = step.data?.action?.executor;

    if (step.type !== StepTypes.End ||
        executor?.name !== RegistrationFlowExecutorConstants.USER_PROVISIONING_EXECUTOR) {
        return step;
    }

    return {
        ...step,
        data: {
            ...step.data,
            action: {
                ...step.data.action,
                executor: {
                    ...(executor ?? {}),
                    name: RegistrationFlowExecutorConstants.PROVISIONING_DISPATCH_EXECUTOR
                }
            }
        }
    };
};

/**
 * Migrates old registration flows with USER_ONBOARD nodes to the new END node format and moves END steps that
 * still name the user provisioning executor to the provisioning dispatch executor.
 *
 * This migrator:
 * 1. Checks if the flow needs migration (contains USER_ONBOARD nodes or a user provisioning END executor)
 * 2. Returns the original flow if no migration is needed
 * 3. Replaces USER_ONBOARD nodes with the new configurable END node
 * 4. Updates navigation references pointing to USER_ONBOARD nodes
 * 5. Preserves the position of the original USER_ONBOARD node
 * 6. Switches the END executor to the provisioning dispatch executor, preserving its metadata
 *
 * @param flow - The registration flow to migrate
 * @returns The migrated registration flow with END nodes, or the original flow if no migration is needed
 */
const endStepMigrator = (flow: RegistrationFlow): RegistrationFlow => {
    if (!flow || !flow.steps || !Array.isArray(flow.steps)) {
        return flow;
    }

    const needsMigration: boolean = flow.steps.some((step: Step) =>
        step.type === StaticStepTypes.UserOnboard ||
        (step.type === StepTypes.End &&
            step.data?.action?.executor?.name === RegistrationFlowExecutorConstants.USER_PROVISIONING_EXECUTOR));

    if (!needsMigration) {
        return flow;
    }

    const migratedSteps: Step[] = flow.steps.map((step: Step) => {
        // Check if this is a USER_ONBOARD step that needs to be migrated
        if (step.type === StaticStepTypes.UserOnboard) {
            // Create the new END node based on the default template
            const endNode: Step = {
                ...defaultEndNodeTemplate,
                position: step.position || defaultEndNodeTemplate.position,
                size: step.size || defaultEndNodeTemplate.size
            } as Step;

            return endNode;
        }

        const migratedStep: Step = migrateProvisioningExecutor(step);

        // For other steps, check if they have navigation references to USER_ONBOARD
        if (migratedStep.data && migratedStep.data.components) {
            const updatedComponents: Element[] = updateNavigationReferences(migratedStep.data.components);

            return {
                ...migratedStep,
                data: {
                    ...migratedStep.data,
                    components: updatedComponents
                }
            };
        }

        return migratedStep;
    });

    return {
        ...flow,
        steps: migratedSteps
    };
};


export default endStepMigrator;
