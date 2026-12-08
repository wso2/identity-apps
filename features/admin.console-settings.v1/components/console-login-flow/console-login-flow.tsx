/**
 * Copyright (c) 2023-2024, WSO2 LLC. (https://www.wso2.com).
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
import { useRequiredScopes } from "@wso2is/access-control";
import { SignOnMethods } from "@wso2is/admin.applications.v1/components/settings/sign-on-methods/sign-on-methods";
import { ApplicationManagementConstants } from "@wso2is/admin.applications.v1/constants/application-management";
import {
    AuthenticationStepInterface,
    AuthenticatorInterface
} from "@wso2is/admin.applications.v1/models/application";
import useUIConfig from "@wso2is/admin.core.v1/hooks/use-ui-configs";
import { AppState } from "@wso2is/admin.core.v1/store";
import { useIdentityProviderList } from "@wso2is/admin.identity-providers.v1/api/identity-provider";
import { StrictIdentityProviderInterface } from "@wso2is/admin.identity-providers.v1/models";
import AILoginFlowProvider from "@wso2is/admin.login-flow.ai.v1/providers/ai-login-flow-provider";
import { FeatureAccessConfigInterface, IdentifiableComponentInterface } from "@wso2is/core/models";
import React, {
    FunctionComponent,
    MutableRefObject,
    ReactElement,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import {
    FederatedAuthenticatorConstants
} from "../../../admin.connections.v1/constants/federated-authenticator-constants";
import {
    useConnectionsSupportingGroups
} from "../../../admin.connections.v1/hooks/use-connections-supporting-groups";
import useConsoleSettings from "../../hooks/use-console-settings";
import "./console-login-flow.scss";

/**
 * Props interface of {@link ConsoleLoginFlow}
 */
interface ConsoleLoginFlowPropsInterface extends IdentifiableComponentInterface {
    /**
     * Whether the console settings feature is locked.
     */
    isFeatureLocked?: boolean;
}

/**
 * Component to render the login and security settings.
 *
 * @param props - Props injected to the component.
 * @returns Console login and security component.
 */
const ConsoleLoginFlow: FunctionComponent<ConsoleLoginFlowPropsInterface> = (
    props: ConsoleLoginFlowPropsInterface
): ReactElement => {
    const { ["data-componentid"]: componentId, isFeatureLocked } = props;
    const { UIConfig } = useUIConfig();

    // In Console login flow, Organization authenticator should not be shown.
    const hiddenAuthenticators: string[] = [
        ...(UIConfig?.hiddenAuthenticators ?? []),
        FederatedAuthenticatorConstants.ORGANIZATION_AUTHENTICATOR
    ];

    const applicationsFeatureConfig: FeatureAccessConfigInterface = useSelector((state: AppState) => {
        return state.config?.ui?.features?.applications;
    });

    const {
        consoleConfigurations,
        isConsoleConfigurationsFetchRequestLoading,
        mutateConsoleConfigurations
    } = useConsoleSettings();

    const isReadOnly: boolean = !(useRequiredScopes(applicationsFeatureConfig?.scopes?.update)) || isFeatureLocked;

    const { t } = useTranslation();

    const { data: idpList } = useIdentityProviderList(null, null, null, "federatedAuthenticators", true);

    // Connections in the Console login flow before the last update, to find the ones that update added.
    const [ idpNamesBeforeUpdate, setIdpNamesBeforeUpdate ] = useState<Set<string>>(null);

    /**
     * Connection names in the Console login flow as loaded. The flow editor changes the loaded steps in place,
     * so the names are read when the flow loads, not when it is saved.
     */
    const savedIdpNames: MutableRefObject<Set<string>> = useRef<Set<string>>(new Set<string>());

    const getIdpNamesInLoginFlow = (): Set<string> => {
        const idpNames: Set<string> = new Set<string>();

        consoleConfigurations?.authenticationSequence?.steps?.forEach((step: AuthenticationStepInterface) => {
            step?.options?.forEach((option: AuthenticatorInterface) => {
                if (option?.idp && option.idp !== ApplicationManagementConstants.PLATFORM_IDP_NAME) {
                    idpNames.add(option.idp);
                }
            });
        });

        return idpNames;
    };

    useEffect(() => {
        savedIdpNames.current = getIdpNamesInLoginFlow();
    }, [ consoleConfigurations ]);

    /**
     * Connections the last update added to the Console login flow.
     */
    const addedConnections: StrictIdentityProviderInterface[] = useMemo(() => {
        if (!idpNamesBeforeUpdate) {
            return [];
        }

        const idpNames: Set<string> = getIdpNamesInLoginFlow();

        return (idpList?.identityProviders ?? []).filter(
            (idp: StrictIdentityProviderInterface) => idpNames.has(idp.name)
                && !idpNamesBeforeUpdate.has(idp.name)
                && idp.federatedAuthenticators?.defaultAuthenticatorId
                    !== FederatedAuthenticatorConstants.AUTHENTICATOR_IDS.ORGANIZATION_ENTERPRISE_AUTHENTICATOR_ID
        );
    }, [ consoleConfigurations?.authenticationSequence, idpList, idpNamesBeforeUpdate ]);

    const { connectionIdsSupportingGroups } = useConnectionsSupportingGroups(
        addedConnections.map((idp: StrictIdentityProviderInterface) => idp.id)
    );

    // Users of these connections get a console role through the connection's groups. Social connections such
    // as Google cannot hold groups, so they are left out.
    const connectionsForGroupMapping: StrictIdentityProviderInterface[] = addedConnections.filter(
        (idp: StrictIdentityProviderInterface) => connectionIdsSupportingGroups.has(idp.id)
    );

    const renderGroupMappingHint = (): ReactElement => {
        if (connectionsForGroupMapping.length === 0) {
            return null;
        }

        return (
            <Alert
                severity="info"
                className="console-login-flow-group-mapping-hint"
                onClose={ () => setIdpNamesBeforeUpdate(null) }
                data-componentid={ `${componentId}-group-mapping-hint` }
            >
                { t("consoleSettings:loginFlow.groupMappingHint") }
            </Alert>
        );
    };

    return (
        <AILoginFlowProvider>
            <div className="console-login-flow" data-componentid={ componentId }>
                { renderGroupMappingHint() }
                <SignOnMethods
                    application={ consoleConfigurations }
                    appId={ consoleConfigurations?.id }
                    authenticationSequence={ consoleConfigurations?.authenticationSequence }
                    clientId={ consoleConfigurations?.clientId }
                    isLoading={ isConsoleConfigurationsFetchRequestLoading }
                    onUpdate={ () => {
                        setIdpNamesBeforeUpdate(savedIdpNames.current);
                        mutateConsoleConfigurations();
                    } }
                    readOnly={ isReadOnly }
                    isSystemApplication={ true }
                    hiddenAuthenticators={ hiddenAuthenticators }
                    data-componentid={ `${componentId}-sign-on-methods` }
                />
            </div>
        </AILoginFlowProvider>
    );
};

ConsoleLoginFlow.defaultProps = {
    "data-componentid": "console-login-flow"
};

export default ConsoleLoginFlow;
