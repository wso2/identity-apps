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

import { Node, ReactFlowState, useStore } from "@xyflow/react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import useValidationStatus from "./use-validation-status";
import Notification, { NotificationType } from "../models/notification";
import { Resource } from "../models/resources";
import { ExecutionTypes } from "../models/steps";

/**
 * Executor meta key the connector reads the action code of the Authsignal flow to run from.
 */
export const AUTHSIGNAL_ACTION_CODE_META_KEY: string = "authsignalActionCode";

/**
 * Validates that an Authsignal step sets its action code. The step does not fall back to the action code of the
 * connector settings, so the flow cannot be published without it.
 *
 * @param nodeId - ID of the execution node.
 * @param executorName - Name of the executor of the execution node.
 * @param actionCode - Action code set on the execution node.
 */
const useAuthsignalActionCodeValidation = (nodeId: string, executorName: string, actionCode: string): void => {
    const { t } = useTranslation();
    const { addNotification, removeNotification } = useValidationStatus();

    const nodes: Node[] = useStore((state: ReactFlowState) => state.nodes);

    const isActionCodeMissing: boolean = executorName === ExecutionTypes.Authsignal && !actionCode?.trim();
    const notificationId: string = `authsignal-action-code-validation-${ nodeId }`;

    useEffect(() => {
        removeNotification(notificationId);

        if (!isActionCodeMissing) {
            return;
        }

        const notification: Notification = new Notification(
            notificationId,
            t("flows:core.executions.authsignal.actionCode.validation.requiredNotification"),
            NotificationType.ERROR
        );

        const currentNode: Node | undefined = nodes.find((node: Node) => node.id === nodeId);

        if (currentNode) {
            notification.addResource((currentNode as unknown) as Resource);
        }
        notification.addResourceFieldNotification(
            `${ nodeId }_${ AUTHSIGNAL_ACTION_CODE_META_KEY }`,
            t("flows:core.executions.authsignal.actionCode.validation.required")
        );
        addNotification(notification);
    }, [ isActionCodeMissing, notificationId ]);

    useEffect(() => {
        return () => {
            removeNotification(notificationId);
        };
    }, [ notificationId ]);
};

export default useAuthsignalActionCodeValidation;
