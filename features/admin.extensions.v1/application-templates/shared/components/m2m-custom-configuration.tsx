/**
 * Copyright (c) 2024-2025, WSO2 LLC. (https://www.wso2.com).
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

import Link from "@oxygen-ui/react/Link";
import useSubscribedAPIResources  from "@wso2is/admin.applications.v1/api/use-subscribed-api-resources";
import {
    AuthorizedAPIListItemInterface,
    AuthorizedPermissionListItemInterface
} from "@wso2is/admin.applications.v1/models/api-authorization";
import { OIDCApplicationConfigurationInterface } from "@wso2is/admin.applications.v1/models/application";
import { history } from "@wso2is/admin.core.v1/helpers/history";
import { AppState } from "@wso2is/admin.core.v1/store";
import { IdentifiableComponentInterface } from "@wso2is/core/models";
import {
    CodeEditor,
    CopyInputField,
    DocumentationLink,
    GenericIconProps,
    Heading,
    Hint,
    SegmentedAccordion,
    Text
} from "@wso2is/react-components";
import React, { FC, ReactElement, useEffect, useMemo, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Card, Form, Grid } from "semantic-ui-react";

type TechnologyArrayPropsInterface = {
    techIcon: GenericIconProps;
    techIconTitle?: string;
}

interface M2MCustomConfigurationPropsInterface extends IdentifiableComponentInterface {
    icons: Array<GenericIconProps["icon"]> | TechnologyArrayPropsInterface[];
    documentationLink: string;
    onTriggerTabUpdate: (tabIndex: number) => void;
    APIAuthorizationTabIndex: number,
    protocolTabIndex: number;
    inboundProtocolConfig: any;
}

interface CustomConfigInterface {
    clientId: string;
    clientSecret: string;
    tokenEndpoint: string;
}

/**
 * M2M application quick start custom configuration.
 *
 * @param props - Props injected to the component.
 * @returns M2M application quick start custom configuration component component.
 */
export const M2MCustomConfiguration: FC<M2MCustomConfigurationPropsInterface> = (
    props: M2MCustomConfigurationPropsInterface
): ReactElement => {

    const {
        onTriggerTabUpdate,
        documentationLink,
        APIAuthorizationTabIndex,
        protocolTabIndex,
        inboundProtocolConfig,
        ["data-componentid"]: componentId
    } = props;

    const { t } = useTranslation();

    const path: string[] = history.location.pathname.split("/");
    const appId: string = path[path.length - 1].split("#")[0];

    const {
        data: subscribedAPIResourcesListData
    } = useSubscribedAPIResources(appId);

    const oidcConfigurations: OIDCApplicationConfigurationInterface = useSelector(
        (state: AppState) => state.application.oidcConfigurations);

    const [ isConfigOpen, setConfigOpen ] = useState<boolean>(true);
    const [ allAuthorizedScopes, setAllAuthorizedScopes ] = useState<AuthorizedPermissionListItemInterface[]>([]);
    const [ copyScopesValue, setCopyScopesValue ] = useState<string>(null);

    /**
     * Extracts the sdk configuration from the inbound protocol configuration and the oidc configurations.
     */
    const sdkConfig: CustomConfigInterface = useMemo(() => {
        if (!inboundProtocolConfig?.oidc || !oidcConfigurations) {
            return undefined;
        }

        return {
            clientId: inboundProtocolConfig.oidc.clientId,
            clientSecret: inboundProtocolConfig.oidc.clientSecret,
            tokenEndpoint: oidcConfigurations.tokenEndpoint
        };
    }, [ inboundProtocolConfig, oidcConfigurations ]);

    /**
     * Initalize the all authorized scopes.
     */
    useEffect(() => {
        if (subscribedAPIResourcesListData?.length > 0) {
            let authorizedScopes: AuthorizedPermissionListItemInterface[] = [];

            subscribedAPIResourcesListData.forEach((subscribedAPIResource: AuthorizedAPIListItemInterface) => {
                authorizedScopes = authorizedScopes.concat(subscribedAPIResource.authorizedScopes);
            });

            setAllAuthorizedScopes(authorizedScopes);
        }
    }, [ subscribedAPIResourcesListData ]);

    /**
     * Initalize the copy scopes value.
     */
    useEffect(() => {
        if (allAuthorizedScopes) {
            setCopyScopesValue(allAuthorizedScopes.map(
                (scope: AuthorizedPermissionListItemInterface) => scope.name).join(" ")
            );
        }
    }, [ allAuthorizedScopes ]);

    const onAPIAuthorizationTabClick = (): void => {
        onTriggerTabUpdate(APIAuthorizationTabIndex);
    };

    const onProtocolTabClick = (): void => {
        onTriggerTabUpdate(protocolTabIndex);
    };

    const productName: string = useSelector((state: AppState) => state.config.ui.productName);

    // eslint-disable-next-line max-len
    let tokenRequest: string = `curl --location '${sdkConfig?.tokenEndpoint}' -H 'Content-Type: application/x-www-form-urlencoded' -H 'Authorization: Basic '${btoa(sdkConfig?.clientId.concat(":", sdkConfig?.clientSecret))}'' -d 'grant_type=client_credentials'`;

    if(copyScopesValue){
        tokenRequest = tokenRequest.concat(` -d 'scope=${copyScopesValue}'`);
    }

    const renderConfigurationFields = (): ReactElement => {
        return (
            <>
                <div className="custom-config-message">
                    <Heading as="h6" compact>
                        <Trans
                            i18nKey={
                                "applications:quickStart" +
                                ".spa.customConfig.protocolConfig"
                            }
                        >
                            Use the following configurations to integrate your application with Asgardeo.
                            For more details on configurations, go to the
                            <Link
                                component="button"
                                type="button"
                                variant="inherit"
                                underline="none"
                                sx={ { "&:focus-visible": { outline: "auto" } } }
                                className="link pointing"
                                onClick={ onProtocolTabClick }
                            >
                                Protocol
                            </Link> tab.
                        </Trans>
                    </Heading>
                </div>
                <Grid className="custom-config-message mt-4 mb-4" >
                    <Grid.Row>
                        <Grid.Column computer={ 14 } widescreen={ 10 }>
                            <Form>
                                <Form.Field>
                                    <label>
                                        {
                                            t("applications:confirmations." +
                                                "clientSecretHashDisclaimer.forms.clientIdSecretForm.clientId.label")
                                        }
                                        <Hint className="mt-0 mb-0" popup>
                                            {
                                                t("extensions:develop.applications.quickstart" +
                                                ".m2m.configurations.clientId.hint", { productName })
                                            }
                                        </Hint>
                                    </label>
                                    <CopyInputField
                                        value={ sdkConfig?.clientId }
                                        data-componentid={ `${ componentId }-client-id-readonly-input` }
                                    />
                                </Form.Field>
                                <Form.Field>
                                    <label>
                                        {
                                            t("applications:quickStart" +
                                            ".twa.oidc.customConfig.clientSecret")
                                        }
                                        <Hint className="mt-0 mb-0" popup>
                                            {
                                                t("extensions:develop.applications.quickstart" +
                                                ".m2m.configurations.clientSecret.hint", { productName })
                                            }
                                        </Hint>
                                    </label>
                                    <CopyInputField
                                        value={ sdkConfig?.clientSecret }
                                        data-componentid={ `${ componentId }-base-url-readonly-input` }
                                        secret={ true }
                                    />
                                </Form.Field>
                                <Form.Field>
                                    <label>
                                        {
                                            t("applications:quickStart" +
                                                ".m2m.customConfig.tokenEndpoint")
                                        }
                                        <Hint className="mt-0 mb-0" popup>
                                            {
                                                t("extensions:develop.applications.quickstart" +
                                                ".m2m.configurations.tokenEndpoint", { productName })
                                            }
                                        </Hint>
                                    </label>
                                    <CopyInputField
                                        value={ sdkConfig?.tokenEndpoint }
                                        data-testid={ `${ componentId }-redirect-url-readonly-input` }
                                        className="mt-2"
                                    />
                                </Form.Field>
                                { !!copyScopesValue && (
                                    <Form.Field>
                                        <label>
                                            {
                                                t("extensions:develop.applications.quickstart.mobileApp" +
                                                    ".configurations.scope.label")
                                            }
                                            <Hint className="mt-0 mb-0" popup>
                                                <Trans
                                                    i18nKey={
                                                        "extensions:develop.applications.quickstart" +
                                                        ".m2m.configurations.scopes"
                                                    }
                                                >
                                                    The list of authorized scopes.
                                                    Include required scopes by authorizing APIs through the
                                                    <Link
                                                        component="button"
                                                        type="button"
                                                        variant="inherit"
                                                        underline="none"
                                                        sx={ { "&:focus-visible": { outline: "auto" } } }
                                                        className="link pointing"
                                                        onClick={ onAPIAuthorizationTabClick }
                                                    >
                                                        API Authorization
                                                    </Link>
                                                    tab.
                                                </Trans>
                                            </Hint>
                                        </label>
                                        <CopyInputField
                                            value={ copyScopesValue }
                                            data-componentid={ `${ componentId }-scope-readonly-input` }
                                        />
                                    </Form.Field>
                                ) }
                                <Form.Field>
                                    <label>
                                        {
                                            t("applications:quickStart" +
                                              ".m2m.customConfig.tokenRequest")
                                        }
                                        <Hint className="mt-0 mb-0" popup>
                                            {
                                                t("extensions:develop.applications.quickstart" +
                                                    ".m2m.configurations.tokenRequest", { productName })
                                            }
                                        </Hint>
                                    </label>
                                    <CodeEditor
                                        oneLiner
                                        readOnly="nocursor"
                                        withClipboardCopy
                                        showLineNumbers={ false }
                                        language="shell"
                                        options={ {
                                            lineWrapping: true
                                        } }
                                        height="100%"
                                        theme="dark"
                                        sourceCode={ tokenRequest }
                                    />
                                </Form.Field>
                            </Form>
                        </Grid.Column>
                    </Grid.Row>
                </Grid>
            </>
        );
    };

    return (
        <Card
            fluid
            className="basic-card no-hover quick-start-custom-config-message no-background"
        >
            <Card.Content textAlign="left">
                <Text muted>
                    <Trans
                        i18nKey={
                            "extensions:develop.applications.quickstart" +
                            ".m2mApp.configurations.heading"
                        }
                    >
                        A Machine-to-Machine Application represents a program that
                        interacts with an API without any user involvement.
                        It uses the { " " }
                        <DocumentationLink
                            link={ documentationLink }
                            showEmptyLinkText
                        >
                            client credentials grant
                        </DocumentationLink> flow to obtain an access token for authorized API access.

                    </Trans>
                </Text>
            </Card.Content>
            <Card.Content>
                <SegmentedAccordion
                    fluid
                    data-componentid={ `${ componentId }-accordion` }
                >
                    <SegmentedAccordion.Title
                        active={ isConfigOpen }
                        data-componentid={ `${ componentId }-headings-accordion-item` }
                        onClick={ () => setConfigOpen(!isConfigOpen) }
                        className="spa-config-accordion-title"
                    >
                        <Heading as="h5">
                            { t("applications:quickStart.m2m.customConfig.configurations") }
                        </Heading>
                    </SegmentedAccordion.Title>
                    <SegmentedAccordion.Content
                        secondary={ false }
                        active={ isConfigOpen }
                        data-componentid={ `${ componentId }-headings-accordion-content` }
                        className="spa-config-accordion-content"
                    >
                        { renderConfigurationFields() }
                    </SegmentedAccordion.Content>
                </SegmentedAccordion>
            </Card.Content>
        </Card>
    );
};
