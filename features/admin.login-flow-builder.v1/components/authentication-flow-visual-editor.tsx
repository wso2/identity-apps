/**
 * Copyright (c) 2023-2026, WSO2 LLC. (https://www.wso2.com).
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

import Alert from "@oxygen-ui/react/Alert";
import AlertTitle from "@oxygen-ui/react/AlertTitle";
import Button from "@oxygen-ui/react/Button";
import { FeatureAccessConfigInterface, useRequiredScopes } from "@wso2is/access-control";
import {
    UnsupportedAuthenticatorInfo,
    useApiAuthCompatibility
} from "@wso2is/admin.applications.v1/hooks/use-api-auth-compatibility";
import {
    AuthenticationSequenceInterface,
    AuthenticationStepInterface,
    AuthenticatorInterface
} from "@wso2is/admin.applications.v1/models/application";
import { AdaptiveScriptUtils } from "@wso2is/admin.applications.v1/utils/adaptive-script-utils";
import useMultiFactorAuthenticatorDetails
    from "@wso2is/admin.connections.v1/api/use-multi-factor-authentication-details";
import { LocalAuthenticatorConstants } from "@wso2is/admin.connections.v1/constants/local-authenticator-constants";
import { AppConstants } from "@wso2is/admin.core.v1/constants/app-constants";
import { history } from "@wso2is/admin.core.v1/helpers/history";
import { AppState } from "@wso2is/admin.core.v1/store";
import { ConnectorPropertyInterface } from "@wso2is/admin.server-configurations.v1/models/governance-connectors";
import { isFeatureEnabled } from "@wso2is/core/helpers";
import { AlertLevels, IdentifiableComponentInterface } from "@wso2is/core/models";
import { addAlert } from "@wso2is/core/store";
import { DocumentationLink, Link, useDocumentation } from "@wso2is/react-components";
import classNames from "classnames";
import cloneDeep from "lodash-es/cloneDeep";
import React, {
    ChangeEvent,
    FunctionComponent,
    HTMLAttributes,
    MutableRefObject,
    ReactElement,
    SVGAttributes,
    SyntheticEvent,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";
import { Trans, useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import ReactFlow, {
    Background,
    BackgroundVariant,
    Controls,
    Edge,
    EdgeTypes,
    MarkerType,
    Node,
    NodeTypes
} from "reactflow";
import { Dispatch } from "redux";
import AuthenticationFlowOptionAddModal from "./authentication-flow-option-add-modal";
import AuthenticationFlowRevertDisclaimerModal from "./authentication-flow-revert-disclaimer-modal";
import AuthenticationFlowUpdateWarningModal from "./authentication-flow-update-warning-modal";
import StepAdditionEdge from "./edges/step-addition-edge";
import DoneNode from "./nodes/done-node";
import SignInBoxNode from "./nodes/sign-in-box-node/sign-in-box-node";
import VisualEditorNotificationPanel from "./visual-editor-notification-panel";
import { ENFORCE_SCRIPT_UPDATE_PERMISSION_FEATURE_ID } from "../constants/editor-constants";
import { FIDO_AUTHENTICATOR_ID } from "../constants/template-constants";
import useAuthenticationFlow from "../hooks/use-authentication-flow";
import useVisualEditorNotifications from "../hooks/use-visual-editor-notifications";
import {
    NotificationCategory,
    NotificationSeverity
} from "../models/visual-editor-notification";
import "reactflow/dist/style.css";
import "./authentication-flow-visual-editor.scss";

/**
 * Prop types for the visual editor component.
 */
export interface AuthenticationFlowVisualEditorPropsInterface extends IdentifiableComponentInterface,
    HTMLAttributes<HTMLDivElement> {
    /**
     * Callback to trigger IDP create wizard.
     */
    onIDPCreateWizardTrigger: (type: string, cb: () => void, template?: any) => void;
    /**
     * Callback to update the authentication sequence.
     * @param sequence - Updated sequence.
     * @param isRevert - Flag to indicate whether the update is a revert.
     */
    onUpdate: (sequence: AuthenticationSequenceInterface, isRevertFlow?: boolean) => void;
}

// TODO: Move this to Oxygen UI once https://github.com/wso2/oxygen-ui/issues/158 is fixed.
const ArrowRotateLeft = ({ ...rest }: SVGAttributes<SVGSVGElement>): ReactElement => (
    <svg
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        viewBox="0 0 24 24"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
        { ...rest }
    >
        <path
            fill="none"
            stroke="#000"
            strokeWidth="2"
            d="M8,3 L3,8 L8,13 M12,20 L15,20 C18.3137085,20 21,17.3137085 21,14 C21,10.6862915 18.3137085,8 15,8 L4,8"
        ></path>
    </svg>
);

/**
 * Visual editor component.
 *
 * @param props - Props injected to the component.
 * @returns Visual editor component.
 */
const AuthenticationFlowVisualEditor: FunctionComponent<AuthenticationFlowVisualEditorPropsInterface> = (
    props: AuthenticationFlowVisualEditorPropsInterface
): ReactElement => {
    const { onIDPCreateWizardTrigger, "data-componentid": componentId, onUpdate, ...rest } = props;

    const { t } = useTranslation();

    const dispatch: Dispatch = useDispatch();

    const {
        applicationMetaData,
        authenticators,
        authenticationSequence,
        addSignInStep,
        addSignInOption,
        defaultAuthenticationSequence,
        isAdaptiveAuthAvailable,
        isValidAuthenticationFlow,
        isConditionalAuthenticationEnabled,
        removeSignInOption,
        removeSignInStep,
        revertAuthenticationSequenceToDefault,
        updateAuthenticationSequence,
        visualEditorFlowNodeMeta
    } = useAuthenticationFlow();

    const isAPIBasedAuthEnabled: boolean =
        applicationMetaData?.advancedConfigurations?.enableAPIBasedAuthentication ?? false;
    const applicationsFeatureConfig: FeatureAccessConfigInterface = useSelector((state: AppState) => {
        return state.config?.ui?.features?.applications;
    });
    const isScriptUpdatePermissionEnforced: boolean = isFeatureEnabled(applicationsFeatureConfig,
        ENFORCE_SCRIPT_UPDATE_PERMISSION_FEATURE_ID);
    const hasScriptUpdatePermission: boolean = useRequiredScopes(
        applicationsFeatureConfig?.subFeatures?.applicationAuthenticationScript?.scopes?.update);
    const isScriptUpdateReadOnly: boolean = isScriptUpdatePermissionEnforced && !hasScriptUpdatePermission;

    const {
        data: FIDOAuthenticatorDetails,
        error: FIDOAuthenticatorDetailsFetchError,
        isLoading: FIDOAuthenticatorDetailsFetchRequestLoading
    } = useMultiFactorAuthenticatorDetails(LocalAuthenticatorConstants.AUTHENTICATOR_IDS.FIDO_AUTHENTICATOR_ID);
    const { unsupportedAuthenticators } = useApiAuthCompatibility(authenticationSequence, isAPIBasedAuthEnabled);
    const {
        addNotification,
        clearNotificationsByCategory,
        errors,
        warnings
    } = useVisualEditorNotifications();

    const { getLink } = useDocumentation();

    const infoAlertRef: MutableRefObject<HTMLDivElement> = useRef<HTMLDivElement>(null);

    const [ authenticatorAddStep, setAuthenticatorAddStep ] = useState<number>(0);
    const [ showAuthenticatorAddModal, setShowAuthenticatorAddModal ] = useState<boolean>(false);
    const [ showRevertDisclaimerModal, setShowRevertDisclaimerModal ] = useState<boolean>(false);
    const [ showUpdateWarningModal, setShowUpdateWarningModal ] = useState<boolean>(false);
    const [ showInfoAlert, setShowInfoAlert ] = useState<boolean>(false);
    const [ InfoAlertContent, setAlertInfoContent ] = useState<ReactElement>(undefined);
    const [ infoAlertType, setInfoAlertType ] = useState<"info" | "warning">("info");
    const [ infoAlertBoxHeight, setInfoAlertBoxHeight ] = useState<number>(0);
    const [ isPasskeyProgressiveEnrollmentEnabled, setIsPasskeyProgressiveEnrollmentEnabled ] =
        useState<boolean>(undefined);

    /**
     * Sync unsupported authenticators to the notification context.
     */
    useEffect(() => {
        clearNotificationsByCategory(NotificationCategory.UNSUPPORTED_AUTHENTICATOR);
        unsupportedAuthenticators.forEach((authenticator: UnsupportedAuthenticatorInfo) => {
            addNotification({
                category: NotificationCategory.UNSUPPORTED_AUTHENTICATOR,
                description: "This authenticator does not support app-native authentication.",
                relatedEntity: authenticator.name,
                severity: NotificationSeverity.WARNING,
                stepNumber: authenticator.stepNumber,
                title: authenticator.displayName
            });
        });
    }, [ unsupportedAuthenticators ]);

    const nodeTypes: NodeTypes = useMemo(() => ({ done: DoneNode, loginBox: SignInBoxNode }), []);
    const edgeTypes: EdgeTypes = useMemo(() => ({ stepAdditionEdge: StepAdditionEdge }), []);
    const nodes: Node[] = useMemo(() => {
        const x: number = 0;
        const y: number = 0;
        const xOffset: number = 250;

        const doneNode: Node = {
            data: {
                "data-componentid": "done-node"
            },
            id: "-1",
            position: { x, y },
            type: "done"
        };

        const stepNodes: (Node & IdentifiableComponentInterface)[] = [];

        authenticationSequence?.steps?.filter((step: AuthenticationStepInterface, index: number) => {
            const signInBoxNode: Node = {
                data: {
                    authenticationSequence,
                    authenticators,
                    "data-componentid": "sign-in-box-node",
                    onAttributeIdentifierStepChange: (
                        _: ChangeEvent<HTMLInputElement>,
                        { stepIndex }: { stepIndex: number }
                    ) => {
                        updateAuthenticationSequence({
                            attributeStepId: stepIndex
                        });
                    },
                    onSignInOptionAdd: (
                        _: SyntheticEvent<HTMLButtonElement | HTMLInputElement>,
                        { stepIndex, toAdd }: { stepIndex: number; toAdd: string }
                    ) => {
                        if (toAdd) {
                            addSignInOption(stepIndex, toAdd);

                            return;
                        }

                        setShowAuthenticatorAddModal(true);
                        setAuthenticatorAddStep(stepIndex);
                    },
                    onSignInOptionRemove: (
                        _: SyntheticEvent<HTMLButtonElement | HTMLInputElement>,
                        { idp, stepIndex, toRemove }: { idp?: string; stepIndex: number; toRemove: string }
                    ) => {
                        removeSignInOption(stepIndex, toRemove, idp);
                    },
                    onSignInOptionSwitch: (
                        _: SyntheticEvent<HTMLButtonElement | HTMLInputElement>,
                        { stepIndex, toRemove, toAdd }: { stepIndex: number; toRemove: string; toAdd: string }
                    ) => {
                        removeSignInOption(stepIndex, toRemove);
                        addSignInOption(stepIndex, toAdd);
                    },
                    onSignInStepRemove: (
                        _: SyntheticEvent<HTMLButtonElement | HTMLInputElement>,
                        { stepIndex }: { stepIndex: number }
                    ) => {
                        removeSignInStep(stepIndex);
                    },
                    onSubjectIdentifierStepChange: (
                        _: SyntheticEvent<HTMLButtonElement | HTMLInputElement>,
                        { stepIndex }: { stepIndex: number }
                    ) => {
                        updateAuthenticationSequence({
                            subjectStepId: stepIndex
                        });
                    },
                    stepIndex: index
                },
                id: `${step.id}`,
                position: { x, y },
                type: "loginBox"
            };

            stepNodes.push(signInBoxNode);

            if (index === authenticationSequence.steps.length - 1) {
                stepNodes.push({
                    ...doneNode,
                    id: `${index + 2}`,
                    position: { x, y }
                });
            }
        });

        stepNodes.forEach((node: Node, index: number) => {
            const previousNode: Node = stepNodes[index - 1];
            const previousNodeHeight: number = visualEditorFlowNodeMeta[parseInt(node.id) - 1]?.height;
            const previousNodeWidth: number = visualEditorFlowNodeMeta[parseInt(node.id) - 1]?.width;
            const currentNodeHeight: number = visualEditorFlowNodeMeta[parseInt(node.id)]?.height;
            const currentNodeWidth: number = visualEditorFlowNodeMeta[parseInt(node.id)]?.width;

            if (previousNodeHeight && currentNodeHeight) {
                // Calculate the center position of the previous node
                const previousNodeCenterY: number = previousNode.position.y + previousNodeHeight / 2;

                // Calculate the new y position for the current node to align it with the center of the previous node
                node.position.y = previousNodeCenterY - currentNodeHeight / 2;
            }

            if (previousNodeWidth && currentNodeWidth) {
                // Calculate the new x position for the current node to align it with the width of the previous node
                node.position.x = previousNode.position.x + previousNodeWidth / 2 + xOffset;
            }

            // Moderation to the start node & done node.
            if (node.id === stepNodes.length.toString()) {
                node.position.x = node.position.x + xOffset / 2;
            }
        });

        return stepNodes;
    }, [ authenticationSequence, authenticators, visualEditorFlowNodeMeta ]);

    const edges: Edge[] = useMemo(() => {
        const lastNodeId: number = nodes.length - 1;

        const edgeStyles: Partial<Edge> = {
            markerEnd: {
                color: "#696969",
                height: 20,
                type: MarkerType.Arrow,
                width: 20
            },
            style: {
                stroke: "#696969",
                strokeWidth: 2
            }
        };

        const stepEdges: Edge[] = cloneDeep(nodes)
            .slice(0, lastNodeId)
            .map((_: Node, index: number) => {
                return {
                    id: `${index}-${index + 1}`,
                    source: `${index}`,
                    target: `${index + 1}`,
                    ...edgeStyles
                };
            });

        const stepAdditionEdge: Edge & IdentifiableComponentInterface = {
            data: {
                onNewStepAddition: () => {
                    addSignInStep();
                }
            },
            "data-componentid": "step-addition-edge",
            id: `${lastNodeId}-${lastNodeId + 1}`,
            source: `${lastNodeId}`,
            target: `${lastNodeId + 1}`,
            type: "stepAdditionEdge",
            ...edgeStyles
        };

        stepEdges.push(stepAdditionEdge);

        return stepEdges;
    }, [ authenticationSequence, nodes ]);

    /**
     * Check whether the passkeys progressive enrollment is enabled or not.
     */
    useEffect(() => {
        if (FIDOAuthenticatorDetailsFetchRequestLoading) {
            return;
        }

        if (FIDOAuthenticatorDetailsFetchError) {
            if (FIDOAuthenticatorDetailsFetchError?.response?.data?.description) {
                dispatch(addAlert({
                    description: t("authenticationProvider:" +
                        "notifications.getConnectionDetails.error.description",
                    { description: FIDOAuthenticatorDetailsFetchError?.response?.data?.description }),
                    level: AlertLevels.ERROR,
                    message: t("authenticationProvider:" +
                        "notifications.getConnectionDetails.error.message")
                }));

                return;
            }

            dispatch(addAlert({
                description: t("authenticationProvider:" +
                    "notifications.getConnectionDetails.genericError.description"),
                level: AlertLevels.ERROR,
                message: t("authenticationProvider:" +
                    "notifications.getConnectionDetails.genericError.message")
            }));

            return;
        }

        if (FIDOAuthenticatorDetails) {
            const properties: ConnectorPropertyInterface[] = FIDOAuthenticatorDetails?.properties;
            const passkeyProgressiveEnrollmentProperty: ConnectorPropertyInterface | undefined =
                properties?.find((property: ConnectorPropertyInterface) =>
                    property.name === "FIDO.EnablePasskeyProgressiveEnrollment");
            const isPasskeyProgressiveEnrollmentEnabled: boolean =
                passkeyProgressiveEnrollmentProperty?.value === "true";

            setIsPasskeyProgressiveEnrollmentEnabled(isPasskeyProgressiveEnrollmentEnabled);
        }
    }, [ FIDOAuthenticatorDetails, FIDOAuthenticatorDetailsFetchError, FIDOAuthenticatorDetailsFetchRequestLoading ]);

    /**
     * Resolve the passkeys info alert messages.
     */
    useEffect(() => {
        const isPasskeyIncludedInAnyStep: boolean = authenticationSequence?.steps?.some(
            (step: AuthenticationStepInterface) =>
                !!step?.options.find(
                    (authenticator: AuthenticatorInterface) =>
                        authenticator?.authenticator === LocalAuthenticatorConstants.AUTHENTICATOR_NAMES
                            .FIDO_AUTHENTICATOR_NAME
                )
        );

        if (isPasskeyIncludedInAnyStep) {
            if (isPasskeyProgressiveEnrollmentEnabled) {
                const isPasskeyIncludedAsAFirstFatorOption: boolean = !!authenticationSequence?.steps[0]?.options.find(
                    (authenticator: AuthenticatorInterface) =>
                        authenticator?.authenticator === LocalAuthenticatorConstants.AUTHENTICATOR_NAMES
                            .FIDO_AUTHENTICATOR_NAME
                );

                if (isPasskeyIncludedAsAFirstFatorOption) {
                    setAlertInfoContent(
                        <>
                            <AlertTitle>
                                {
                                    t("applications:edit.sections" +
                                    ".signOnMethod.sections.landing.flowBuilder." +
                                    "types.passkey.info.progressiveEnrollmentEnabled")
                                }
                            </AlertTitle>
                            <Trans
                                i18nKey={
                                    t("applications:edit.sections" +
                                    ".signOnMethod.sections.landing.flowBuilder.types.passkey." +
                                    "info.passkeyAsFirstStepWhenprogressiveEnrollmentEnabled")
                                }
                            >
                                <strong>Note : </strong> For on-the-fly user enrollment with passkeys,
                                use the <strong>Passkeys Progressive Enrollment</strong> template in
                                <strong> Conditional Authentication</strong> section.
                            </Trans>
                            <DocumentationLink
                                link={
                                    getLink("develop.applications.editApplication.signInMethod.fido")
                                }
                                showEmptyLink={ false }
                            >
                                { t("common:learnMore") }
                            </DocumentationLink>
                        </>
                    );
                    setInfoAlertType("info");

                } else {
                    setAlertInfoContent(
                        <>
                            <AlertTitle>
                                {
                                    t("applications:edit.sections" +
                                    ".signOnMethod.sections.landing.flowBuilder." +
                                    "types.passkey.info.progressiveEnrollmentEnabled")
                                }
                            </AlertTitle>
                            <Trans
                                i18nKey={
                                    t("applications:edit.sections" +
                                    ".signOnMethod.sections.landing.flowBuilder.types.passkey." +
                                    "info.passkeyIsNotFirstStepWhenprogressiveEnrollmentEnabled")
                                }
                            >
                                Users can enroll passkeys on-the-fly. If users wish to enroll multiple
                                passkeys they should do so via <strong>My Account</strong>.
                            </Trans>
                            <DocumentationLink
                                link={ getLink("develop.applications.editApplication.signInMethod.fido") }
                                showEmptyLink={ false }
                            >
                                { t("common:learnMore") }
                            </DocumentationLink>
                        </>
                    );
                    setInfoAlertType("info");
                }
            } else {
                setAlertInfoContent(
                    <>
                        <Trans
                            i18nKey={
                                t("applications:edit.sections" +
                                ".signOnMethod.sections.landing.flowBuilder." +
                                "types.passkey.info.progressiveEnrollmentDisabled")
                            }
                        >
                            <Link
                                external={ false }
                                onClick={ () => {
                                    history.push(
                                        AppConstants.getPaths().get("IDP_EDIT")
                                            .replace(":id", FIDO_AUTHENTICATOR_ID)
                                    );
                                } }
                            >
                                Passkey progressive enrollment
                            </Link>
                                &nbsp; is disabled. Users must enroll
                                their passkeys through <strong>My Account</strong> to use passwordless sign-in.
                        </Trans>
                        <DocumentationLink
                            link={ getLink("develop.applications.editApplication.signInMethod.fido") }
                            showEmptyLink={ false }
                        >
                            { t("common:learnMore") }
                        </DocumentationLink>
                    </>
                );
                setInfoAlertType("info");
            }

            setShowInfoAlert(true);
        } else {
            setShowInfoAlert(false);
        }
    }, [ isPasskeyProgressiveEnrollmentEnabled, authenticationSequence?.steps ]);

    useEffect(() => {
        const isIdentifierFirstAsFirstFactorOption: boolean = !!authenticationSequence?.steps?.[0]?.options?.find(
            (authenticator: AuthenticatorInterface) =>
                authenticator?.authenticator === LocalAuthenticatorConstants.AUTHENTICATOR_NAMES
                    .IDENTIFIER_FIRST_AUTHENTICATOR_NAME
        );
        const isSharedUserIdentifierAsFirstFactorOption: boolean = !!authenticationSequence?.steps?.[0]?.options?.find(
            (authenticator: AuthenticatorInterface) =>
                authenticator?.authenticator === LocalAuthenticatorConstants.AUTHENTICATOR_NAMES
                    .SHARED_USER_IDENTIFIER_AUTHENTICATOR_NAME
        );
        const isTOTPAsSecondFactorOption: boolean = !!authenticationSequence?.steps?.[1]?.options?.find(
            (authenticator: AuthenticatorInterface) =>
                authenticator?.authenticator === LocalAuthenticatorConstants.AUTHENTICATOR_NAMES
                    .TOTP_AUTHENTICATOR_NAME
        );

        if (isTOTPAsSecondFactorOption) {
            if (isIdentifierFirstAsFirstFactorOption || isSharedUserIdentifierAsFirstFactorOption) {
                const infoKeyPrefix: string = isSharedUserIdentifierAsFirstFactorOption
                    ? "totpWithSharedUserIdentifier"
                    : "totpWithIdentifierFirst";
                const handlerName: string = isSharedUserIdentifierAsFirstFactorOption
                    ? "Shared User Identifier"
                    : "Identifier First";

                setAlertInfoContent(
                    <>
                        <AlertTitle>
                            {
                                t("applications:edit.sections" +
                                ".signOnMethod.sections.landing.flowBuilder." +
                                `types.totp.info.${ infoKeyPrefix }Enabled`)
                            }
                        </AlertTitle>
                        <Trans
                            i18nKey={
                                t("applications:edit.sections" +
                                ".signOnMethod.sections.landing.flowBuilder." +
                                `types.totp.info.${ infoKeyPrefix }EnabledMessage`)
                            }
                        >
                            Configuring TOTP authenticator with { handlerName } handler
                            is not recommended as <strong>TOTP progressive
                            enrollment</strong> is enabled by default. You can disable TOTP
                            progressive enrollment through <strong> Conditional Authentication</strong> script.
                        </Trans>
                        <DocumentationLink
                            link={
                                getLink("develop.applications.editApplication.signInMethod.totp")
                            }
                            showEmptyLink={ false }
                        >
                            { t("common:learnMore") }
                        </DocumentationLink>
                    </>
                );
                setInfoAlertType("warning");
                setShowInfoAlert(true);
            }
        }
    }, [ isPasskeyProgressiveEnrollmentEnabled, authenticationSequence?.steps ]);

    /**
     * This use effect will handle the location of the revert default
     * button accoriding to the height of the info alert.
     */
    useEffect(() => {
        if (showInfoAlert) {
            if (infoAlertRef?.current) {
                const rect: DOMRect = infoAlertRef?.current?.getBoundingClientRect();
                const elementHeight: number = rect?.height;

                setInfoAlertBoxHeight(elementHeight);
            }
        } else {
            setInfoAlertBoxHeight(0);
        }
    }, [ showInfoAlert ]);

    return (
        <>
            <div
                className={ classNames("react-flow-container", "visual-editor") }
                data-componentid={ componentId }
                { ...rest }
            >
                {
                    showInfoAlert ? (
                        <Alert
                            className="visual-editor-info-message"
                            severity={ infoAlertType }
                            onClose={ () => setShowInfoAlert(false) }
                            ref={ infoAlertRef }
                        >
                            { InfoAlertContent }
                        </Alert>
                    ): null
                }
                { /* Revert button will be shown only if the script is empty */ }
                { (!isScriptUpdateReadOnly || AdaptiveScriptUtils.isEmptyScript(authenticationSequence?.script)) &&
                    (<div
                        style={ {
                            alignItems: "center",
                            display: "flex",
                            gap: "10px",
                            margin: "15px",
                            marginTop: `${infoAlertBoxHeight + 15}px`,
                            position: "absolute",
                            right: 0,
                            zIndex: 5
                        } }
                    >
                        <VisualEditorNotificationPanel
                            data-componentid={ `${ componentId }-notification-panel` }
                        />
                        <Button
                            className="revert-to-default-button"
                            color="secondary"
                            onClick={ () => setShowRevertDisclaimerModal(true) }
                            data-componentid={ `${componentId}-revert-button` }
                            style={ { margin: 0, position: "relative" } }
                        >
                            <ArrowRotateLeft />
                            { t("authenticationFlow:visualEditor.actions.revert.label") }
                        </Button>
                    </div>)
                }
                <ReactFlow
                    fitView
                    nodeTypes={ nodeTypes }
                    edgeTypes={ edgeTypes }
                    nodes={ nodes }
                    edges={ edges }
                    proOptions={ { hideAttribution: true } }
                >
                    <Background color={ "#e1e1e1" } gap={ 16 } variant={ BackgroundVariant.Dots } size={ 2 } />
                    <Controls />
                    { (!isAdaptiveAuthAvailable || !isConditionalAuthenticationEnabled || isScriptUpdateReadOnly)
                        && (
                            <Button
                                color="primary"
                                variant="contained"
                                className="update-button"
                                onClick={ () => {
                                    if (warnings.length > 0 || errors.length > 0) {
                                        setShowUpdateWarningModal(true);
                                    } else {
                                        onUpdate(authenticationSequence);
                                    }
                                } }
                                disabled={ !isValidAuthenticationFlow }
                                data-componentid={ `${componentId}-update-button` }
                            >
                                { t("authenticationFlow:visualEditor.actions.update.label") }
                            </Button>
                        ) }
                </ReactFlow>
            </div>
            { showAuthenticatorAddModal && (
                <AuthenticationFlowOptionAddModal
                    open={ showAuthenticatorAddModal }
                    onClose={ () => setShowAuthenticatorAddModal(false) }
                    currentStep={ authenticatorAddStep }
                    onIDPCreateWizardTrigger={ onIDPCreateWizardTrigger }
                />
            ) }
            <AuthenticationFlowRevertDisclaimerModal
                open={ showRevertDisclaimerModal }
                onClose={ () => setShowRevertDisclaimerModal(false) }
                onPrimaryActionClick={ () => {
                    revertAuthenticationSequenceToDefault();
                    onUpdate(defaultAuthenticationSequence, true);
                    setShowRevertDisclaimerModal(false);
                } }
            />
            <AuthenticationFlowUpdateWarningModal
                open={ showUpdateWarningModal }
                onClose={ () => setShowUpdateWarningModal(false) }
                warnings={ warnings }
                errors={ errors }
                onConfirm={ () => onUpdate(authenticationSequence) }
            />
        </>
    );
};

/**
 * Default props for the component.
 */
AuthenticationFlowVisualEditor.defaultProps = {
    "data-componentid": "authentication-flow-visual-editor"
};

export default AuthenticationFlowVisualEditor;
