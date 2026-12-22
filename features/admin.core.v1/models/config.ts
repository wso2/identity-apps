/**
 * Copyright (c) 2020-2026, WSO2 LLC. (https://www.wso2.com).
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

import { ResponseMode, Storage } from "@asgardeo/auth-react";
import { FeatureAccessConfigInterface } from "@wso2is/access-control";
import { ActionsResourceEndpointsInterface } from "@wso2is/admin.actions.v1/models/endpoints";
import { AgentsResourceEndpointsInterface } from "@wso2is/admin.agents.v1/models/endpoints";
import { ApplicationsTemplatesEndpointsInterface } from "@wso2is/admin.application-templates.v1/models/endpoints";
import {
    ApplicationTemplateLoadingStrategies
} from "@wso2is/admin.applications.v1/models/application";
import { ApplicationsResourceEndpointsInterface } from "@wso2is/admin.applications.v1/models/endpoints";
import {
    WorkflowAssociationsResourceEndpointsInterface,
    WorkflowsResourceEndpointsInterface
} from "@wso2is/admin.approval-workflows.v1/models/endpoints";
import { BrandingPreferenceResourceEndpointsInterface } from "@wso2is/admin.branding.v1/models/endpoints";
import { CustomerDataServiceEndpointsInterface } from "@wso2is/admin.cds.v1/models/endpoints";
import { CertificatesResourceEndpointsInterface } from "@wso2is/admin.certificates.v1";
import { ClaimResourceEndpointsInterface } from "@wso2is/admin.claims.v1/models/endpoints";
import { ConnectionResourceEndpointsInterface } from "@wso2is/admin.connections.v1";
import { DevicePoliciesResourceEndpointsInterface } from "@wso2is/admin.device-policies.v1/models/endpoints";
import { DevicesResourceEndpointsInterface } from "@wso2is/admin.devices.v1/models/endpoints";
import { FlowBuilderCoreResourceEndpointsInterface } from "@wso2is/admin.flow-builder-core.v1/models/endpoints";
import { GroupsResourceEndpointsInterface } from "@wso2is/admin.groups.v1/models/endpoints";
import { RemoteLoggingResourceEndpointsInterface } from "@wso2is/admin.logs.v1/models/endpoints";
import { ScopesResourceEndpointsInterface } from "@wso2is/admin.oidc-scopes.v1";
import { OrganizationResourceEndpointsInterface } from "@wso2is/admin.organizations.v1/models";
import { PolicyAdministrationEndpointsInterface } from "@wso2is/admin.policy-administration.v1/models/endpoints";
import { RolesResourceEndpointsInterface } from "@wso2is/admin.roles.v2/models/endpoints";
import { RulesEndpointsInterface } from "@wso2is/admin.rules.v1/models/endpoints";
import { SecretsManagementEndpoints } from "@wso2is/admin.secrets.v1/models/endpoints";
import {
    ServerConfigurationsResourceEndpointsInterface
} from "@wso2is/admin.server-configurations.v1/models/endpoints";
import { SMSTemplateResourceEndpointsInterface } from "@wso2is/admin.sms-templates.v1/models/endpoints";
import { ExtensionTemplatesEndpointsInterface } from "@wso2is/admin.template-core.v1/models/endpoints";
import { TenantResourceEndpointsInterface } from "@wso2is/admin.tenants.v1/models/endpoints";
import { UsersResourceEndpointsInterface } from "@wso2is/admin.users.v1/models/endpoints";
import { UserstoreResourceEndpointsInterface } from "@wso2is/admin.userstores.v1/models/endpoints";
import { ValidationServiceEndpointsInterface } from "@wso2is/admin.validation.v1/models";
import { ConsentMgtResourceEndpointsInterface } from "@wso2is/common.consents.v1/models/endpoints";
import {
    CommonConfigInterface,
    CommonDeploymentConfigInterface,
    CommonUIConfigInterface
} from "@wso2is/core/models";
import { I18nModuleOptionsInterface } from "@wso2is/i18n";
import { WorkflowRequestsResourceEndpointsInterface } from "../../admin.workflow-requests.v1/configs/endpoints";
import { FlowExtensionResourceEndpointsInterface } from "../configs/endpoints";

type ConfigInterface = CommonConfigInterface<
    DeploymentConfigInterface,
    ServiceResourceEndpointsInterface,
    FeatureConfigInterface,
    I18nModuleOptionsInterface,
    UIConfigInterface>;


interface ConnectionConfigInterface extends FeatureAccessConfigInterface {
    /**
     * Connection templates.
     */
    templates?: Record<string, any>[];
}

/**
 * Extended feature config for onboarding with deployment-specific fields.
 */
interface OnboardingFeatureConfigInterface extends FeatureAccessConfigInterface {
    /**
     * Cutoff date (YYYY-MM-DD) for determining whether a user is "new".
     * Users with SCIM2 meta.created on or after this date are considered new.
     */
    featureDeployedDate?: string;
}

/**
 * Application configuration interface.
 */
export interface FeatureConfigInterface {
    /**
     * Action management feature.
     */
    actions?: FeatureAccessConfigInterface;
    /**
     * Agent management feature.
     */
    agents?: FeatureAccessConfigInterface;
    /**
     * Device assurance policies feature.
     */
    devicePolicies?: FeatureAccessConfigInterface;
    /**
     * Device management feature.
     */
    devices?: FeatureAccessConfigInterface;
    /**
     * Admin user management feature.
     */
    administrators?: FeatureAccessConfigInterface;
    /**
     * Analytics feature.
     */
    analytics?: FeatureAccessConfigInterface;
    /**
     * API resources feature.
     */
    apiResources?: FeatureAccessConfigInterface;
    /**
     * Application management feature.
     */
    applications?: FeatureAccessConfigInterface;
    /**
     * Application roles feature.
     */
    applicationRoles?: FeatureAccessConfigInterface;
    /**
     * Workflow approvals feature.
     */
    approvals?: FeatureAccessConfigInterface;
    /**
     * Attribute dialects(Claim dialects) feature.
     */
    attributeDialects?: FeatureAccessConfigInterface;
    /**
     * Attribute verification feature.
     */
    attributeVerification?: FeatureAccessConfigInterface;
    /**
     * Branding configurations feature.
     */
    branding?: FeatureAccessConfigInterface;
    /**
     * Certificates configurations feature.
     */
    certificates?: FeatureAccessConfigInterface;
    /**
     * CLI settings feature. Gates the CLI Settings page which manages the CLI
     * application and its user assignments.
     */
    cliSettings?: FeatureAccessConfigInterface;
    /**
     * Console settings feature. Currently the only consumer is the console-roles permissions UI,
     * which reads the granular-console-permissions flag from its `disabledFeatures` list.
     */
    consoleSettings?: FeatureAccessConfigInterface;
    /**
     * Copilot AI assistant feature.
     */
    copilot?: FeatureAccessConfigInterface;
    /**
     * Email providers feature.
     */
    emailProviders?: FeatureAccessConfigInterface;
    /**
     * Flow orchestration feature.
     */
    flows?: FeatureAccessConfigInterface;
    /**
     * Flow Extension feature.
     */
    flowExtensions?: FeatureAccessConfigInterface;
    /**
     * Getting started feature.
     */
    gettingStarted?: FeatureAccessConfigInterface;
    /**
     * Onboarding wizard feature.
     */
    onboarding?: OnboardingFeatureConfigInterface;
    /**
     * SMS providers feature.
     */
    smsProviders?: FeatureAccessConfigInterface;
    /**
     * Push providers feature.
     */
    pushProviders?: FeatureAccessConfigInterface;
    /**
     * Notification channels feature.
     */
    notificationChannels?: FeatureAccessConfigInterface;
    /**
     * Email templates feature.
     */
    emailTemplates?: FeatureAccessConfigInterface;
    /**
     * General Configuration settings feature.
     */
    governanceConnectors?: FeatureAccessConfigInterface;
    /**
     * Groups feature.
     */
    groups?: FeatureAccessConfigInterface;
    /**
     * Guest User Feature
     */
    guestUser?: FeatureAccessConfigInterface;
    /**
     * Parent User Invite Feature
     */
    parentUserInvitation?: FeatureAccessConfigInterface;
    /**
     * Connection sharing feature (share IdPs / connections with organizations).
     */
    connectionSharing?: FeatureAccessConfigInterface;
    /**
     * Identity provider management feature.
     */
    identityProviders?: FeatureAccessConfigInterface;
    /**
     * Identity provider groups feature.
     */
    identityProviderGroups?: FeatureAccessConfigInterface;
    /**
     * FAPI Security Policy feature.
     */
    fapi?: FeatureAccessConfigInterface;
    /**
     * Identity verification provider management feature.
     */
    identityVerificationProviders?: FeatureAccessConfigInterface;
    /**
     * Login and Registration feature.
     */
    loginAndRegistration?: FeatureAccessConfigInterface;
    /**
     * OIDC Scope management feature.
     */
    oidcScopes?: FeatureAccessConfigInterface;
    /**
     * Organization management feature.
     */
    organizations?: FeatureAccessConfigInterface;
    /**
     * Organization discovery feature.
     */
    organizationDiscovery?: FeatureAccessConfigInterface;
    /**
     * Organization role management feature.
     */
    organizationsRoles?: FeatureAccessConfigInterface;
    /**
     * Remote Fetch Config management feature.
     */
    remoteFetchConfig?: FeatureAccessConfigInterface;
    /**
     * Resident IDP Config management feature.
     */
    server?: FeatureAccessConfigInterface;
    /**
     * Role management feature.
     */
    roles?: FeatureAccessConfigInterface;
    /**
     * Saml2 Configurations feature.
     */
    saml2Configuration?: FeatureAccessConfigInterface;
    /**
     * Session management Configurations feature
     */
    sessionManagement?: FeatureAccessConfigInterface;
    /**
     * SMS templates feature.
     */
    smsTemplates?: FeatureAccessConfigInterface;
    /**
     * User store configurations feature.
     */
    userStores?: FeatureAccessConfigInterface;
    /**
     * User management feature.
     */
    users?: FeatureAccessConfigInterface;
    /**
     * User roles feature.
     */
    userRoles?: FeatureAccessConfigInterface;
    /**
     * Secret Management Feature UI Access Scopes.
     */
    secretsManagement?: FeatureAccessConfigInterface;
    /**
     * Tenant management feature.
     */
    tenants?: FeatureAccessConfigInterface;
    /**
     * Try It feature
     */
    tryIt?: FeatureAccessConfigInterface;
    /**
     * Event Management feature
     */
    events?: FeatureAccessConfigInterface;
    /**
     * Organization insights feature
     */
    insights?: FeatureAccessConfigInterface
    /**
     * Diagnostic Logs feature.
     */
    diagnosticLogs?: FeatureAccessConfigInterface
    /**
     * Audit Logs feature.
     */
    auditLogs?: FeatureAccessConfigInterface
    /**
     * Remote log publishing feature.
     */
    remoteLogging?: FeatureAccessConfigInterface;
    /**
     * Event Configurations feature
     */
    eventConfiguration?: FeatureAccessConfigInterface;
    /**
     * Bulk Import Feature
     */
    bulkUserImport?: FeatureAccessConfigInterface;
    /**
     * WS Federation Configurations feature
     */
    wsFedConfiguration?: FeatureAccessConfigInterface;
    /**
     * Resident Outbound Provisioning feature
     */
    residentOutboundProvisioning?: FeatureAccessConfigInterface;
    /**
     * Rule based password expiry feature
     */
    ruleBasedPasswordExpiry?: FeatureAccessConfigInterface;
    /**
     * Consent management feature.
     */
    consents?: FeatureAccessConfigInterface;
    /**
     * Connection management feature.
     */
    connections?: ConnectionConfigInterface;
    /**
     * Notification sending feature.
     */
    internalNotificationSending?: FeatureAccessConfigInterface;
    /**
     * Registration flow builder feature.
     */
    registrationFlowBuilder?: FeatureAccessConfigInterface;
    /**
     * Workflow instances feature.
     */
    workflowInstances?: FeatureAccessConfigInterface;
    /**
     * Workflow feature.
     */
    approvalWorkflows?: FeatureAccessConfigInterface;
     /**
     * Customer Data feature.
     */
    customerData?: FeatureAccessConfigInterface;
    /**
     * Customer Data Service feature.
     */
    customerDataService?: FeatureAccessConfigInterface;
    /**
     * Organization settings of the Customer Data Service.
     */
    customerDataOrganizationSettings?: FeatureAccessConfigInterface;
    /**
     * Presentation definitions (VP template) management feature.
     */
    presentationDefinitions?: FeatureAccessConfigInterface;
}

/**
 * Portal Deployment config interface inheriting the common configs from core module.
 */
export interface DeploymentConfigInterface extends CommonDeploymentConfigInterface<ResponseMode, Storage> {
    /**
     * Configs of the Admin app.
     */
    adminApp: ExternalAppConfigInterface;
    /**
     * Configs of the myaccount app.
     */
    accountApp: ExternalAppConfigInterface;
    /**
     * Central deployment enabled.
     */
    centralDeploymentEnabled: boolean;
    /**
     * Configs of the developer app.
     */
    developerApp: ExternalAppConfigInterface;
    /**
     * Configs for extensions.
     */
    extensions: Record<string, unknown>;
    /**
     * URL of the help center.
     */
    helpCenterURL?: string;
    /**
     * URL of the doc site.
     */
    docSiteURL?: string;
    /**
     * Configs of multiple application protocol.
     */
    allowMultipleAppProtocols?: boolean;
    /**
     * Region selection enabled.
     * This is used to enable/disable the region selection in the organization creation page.
     */
    regionSelectionEnabled?: boolean;
}

/**
 * Flow execution compatibility settings from the tenant/sub-org API.
 */
export interface FlowExecutionCompatibilityInterface {
    enableLegacyFlows?: string;
    enableLegacySelfRegistrationFlow?: string;
    enableLegacyInvitedUserRegistrationFlow?: string;
    enableLegacyPasswordRecoveryFlow?: string;
}

/**
 * SCIM2 compatibility settings.
 */
export interface Scim2CompatibilityInterface {
    enforceReadOnlyAttributes?: string;
}

/**
 * Compatibility settings of an action that is executed when a token is issued.
 */
export interface TokenIssuanceActionCompatibilityInterface {
    enableForTokenExchangeGrant?: string;
}

/**
 * Tenant/sub-organization compatibility settings from /api/server/v1/configs/compatibility-settings.
 */
export interface CompatibilitySettingsInterface extends Record<string, unknown> {
    flowExecution?: FlowExecutionCompatibilityInterface;
    preIssueAccessTokenAction?: TokenIssuanceActionCompatibilityInterface;
    preIssueIdTokenAction?: TokenIssuanceActionCompatibilityInterface;
    scim2?: Scim2CompatibilityInterface;
}

/**
 * Interface for defining settings and configs of an external app.
 */
interface ExternalAppConfigInterface {
    /**
     * Access URL for the central app.
     */
    centralAppPath?: string;
    /**
     * App base path. ex: `/account`, `/admin` etc.
     */
    basePath: string;
    /**
     * Display name for the app.
     */
    displayName: string;
    /**
     * Access path/URL for the app.
     */
    path: string;
    /**
     * Access path/URL for the consumer account app.
     */
    tenantQualifiedPath: string;
}

type GovernanceConnectorsFeatureConfig = Record<string, {
    disabledFeatures: string[]
}>

/**
 * Interface representing the configuration for multi-tenancy.
 */
interface MultiTenancyConfigInterface {
    /**
     * Indicates if the dot extension is mandatory in the tenant domain.
     */
    isTenantDomainDotExtensionMandatory: boolean;
    /**
     * Regular expression for illegal characters in the tenant domain.
     */
    tenantDomainIllegalCharactersRegex: string;
    /**
     * Regular expression for validating the tenant domain.
     */
    tenantDomainRegex: string;
}

/**
 * Interface for. Actions UI level configurations.
 */
interface ActionsUIConfigInterface {
    types: {
        [ key: string ]: {
            version: {
                latest: string;
            }
        }
    }
}

/**
 * CLI settings feature-specific properties.
 *
 * Configured under `cliSettings.properties` in the feature config. The CLI application
 * name and client ID differ between Identity Server and Asgardeo, hence they are
 * configurable per deployment.
 */
export interface CLISettingsPropertiesInterface {
    /**
     * Name of the application that backs the CLI tool.
     */
    applicationName?: string;
    /**
     * OAuth client ID of the CLI application.
     */
    clientId?: string;
}

/**
 * Portal UI config interface inheriting the common configs from core module.
 */
export interface UIConfigInterface extends CommonUIConfigInterface<FeatureConfigInterface> {
    /**
     * Actions related configurations.
     */
    actions: ActionsUIConfigInterface;
    /**
     * Should the admin notice be enabled.
     */
    adminNotice?: {
        enabled: boolean;
        plannedRollOutDate: string;
    };
    /**
     * Path to the favicon of the application.
     */
    appFaviconPath?: string;
    /**
     * How should the application templates be loaded.
     * If `LOCAL` is selected, app will resort to in app templates.
     * `REMOTE` will fetch templates from the template management REST API.
     */
    applicationTemplateLoadingStrategy?: ApplicationTemplateLoadingStrategies;
    /**
     * Connection resources URL.
     */
    connectionResourcesUrl?: string;
    /**
     * Configuration to enable Google One Tap for specific tenants.
     */
    googleOneTapEnabledTenants?: string[];
    /**
     * Fully-qualified class name of the default token issuer.
     */
    defaultTokenIssuerClass?: string;
    /**
     * API resource management UI configurations.
     */
    apiResourceManagement?: APIResourceManagementUIConfigInterface;
    /**
     * Set of authenticators to be hidden in application sign on methods.
     */
    hiddenAuthenticators?: string[];
    /**
     * Set of custom first factor authenticator names available in application login flow builder.
     * Merged with the default first factor authenticators list.
     * When merging, both the name and the ID (encoded name) of the authenticators are added to the list.
     */
    loginFlowCustomFirstFactorAuthenticators?: string[];
    /**
     * Set of custom second factor only authenticator names available in application login flow builder.
     * Merged with the default second factor authenticators list.
     * When merging, both the name and the ID (encoded name) of the authenticators are added to the list.
     */
    loginFlowCustomSecondFactorAuthenticators?: string[];
    /**
     * Set of connections to be hidden.
     */
    hiddenConnectionTemplates?: string[];
    /**
     * Set of outbound provisioning connectors to be hidden.
     * Use connector names (e.g., "googleapps", "salesforce", "scim").
     */
    hiddenOutboundProvisioningConnectors?: string[];
    /**
     * Set of application templates to be hidden.
     * Include the IDs of application templates.
     */
    hiddenApplicationTemplates?: string[];
    /**
     * Configurations for IDP templates.
     */
    identityProviderTemplates: IdentityProviderTemplatesConfigInterface;
    /**
     * Should default dialects be allowed for editing.
     */
    isDefaultDialectEditingEnabled?: boolean;
    /**
     * Should dialects addition be allowed.
     */
    isDialectAddingEnabled?: boolean;
    /**
     * Flag to check if the claims uniqueness validation is enabled.
     */
    isClaimUniquenessValidationEnabled?: boolean;
    /**
     * Flag to check if the `OAuth.EnableClientSecretHash` is enabled in the `identity.xml`.
     */
    isClientSecretHashEnabled?: boolean;
    /**
     * Flag to check if the enhanced organization authentication feature is enabled.
     */
    isEnhancedOrganizationAuthenticationFeatureEnabled?: boolean;
    /**
     * Flag to check if the feature gate should be enabled.
     */
    isFeatureGateEnabled?: boolean;
    /**
     * Enable roles and groups separation.
     */
    isGroupAndRoleSeparationEnabled?: boolean;
    /**
     * Is Request path section enabled in applications.
     */
    isRequestPathAuthenticationEnabled?: boolean;
    /**
     * Flag to check whether to list all the attribute dialects
     */
    listAllAttributeDialects?: boolean;
    /**
     * Flag to check whether to enable the identity claims.
     */
    enableIdentityClaims?: boolean;
    /**
     * Flag to check whether email as a username feature is enabled.
     */
    enableEmailDomain?: boolean;
    /**
     * Should show/hide marketing consent banner.
     */
    isMarketingConsentBannerEnabled: boolean;
    /**
     * Whether a SAAS deployment or not.
     */
    isSAASDeployment: boolean;
    /**
     * Enable old UI of email provider.
     */
    enableOldUIForEmailProvider: boolean;
    /**
     * Maximum character length for the OAuth scopes field in the HTTP-based email provider.
     * Defaults to 1023 to match the default database column size. Configurable to support
     * deployments with a different column length.
     */
    httpEmailProviderScopesMaxLength?: number;
    /**
     * Maximum character length for the body field in the HTTP-based email provider.
     * Defaults to 1023. Configurable to support deployments with a different column length.
     */
    httpEmailProviderBodyMaxLength?: number;
    /**
     * Enable/Disable custom email template feature
     */
    enableCustomEmailTemplates: boolean;
    /**
     * Enable/Disable blocking outbound provisioning feature.
     */
    enableBlockingOutboundProvisioning?: boolean;
    /**
     * Enable/Disable custom SMS template feature
     */
    enableCustomSmsTemplates: boolean;
    /**
     * Enable/Disable the legacy locale dropdown (using supported i18n languages from store)
     * in email and SMS template edit pages. When true, the old dropdown is shown instead of
     * the new autocomplete input that lists all locales.
     */
    enableLegacyLocaleDropdown?: boolean;
    /**
     * List of features to be enabled in console role permissions, even if the feature is disabled
     * in the feature config. This is to allow certain features to be assignable in console roles,
     * even if they are not generally available for use in the console.
     */
    enabledFeatureOverridesInConsoleRolePermissions?: string[];
    /**
     * Whether the organization custom roles feature is enabled for the server.
     */
    isOrganizationCustomRolesFeatureEnabled?: boolean;
    /**
     * Enable signature validation certificate alias.
     */
    isSignatureValidationCertificateAliasEnabled?: boolean;
    /**
     * Send applications whose custom claim dialect renames at least one attribute to the local dialect
     * attribute selector. Off by default; the scope grouped selector keeps handling them unless this is on.
     */
    isCustomClaimDialectRoutingEnabled?: boolean;
    /**
     * Enable/Disable the custom claim mapping feature.
     */
    isCustomClaimMappingEnabled?: boolean;
    /**
     * Enable/Disable the custom claim mapping merge feature.
     */
    isCustomClaimMappingMergeEnabled?: boolean;
    /**
     * Configurations related to routing.
     */
    routes: RouteConfigInterface;
    /**
     * Self app name.
     */
    selfAppIdentifier: string;
    /**
     * System apps list.
     */
    systemAppsIdentifiers: string[];
    /**
     * Is editing system roles allowed
     */
    isEditingSystemRolesAllowed: boolean;
    /**
     * Show App Switch button in the Header.
     */
    showAppSwitchButton?: boolean;
    /**
     * Show documentation links throughout the console.
     */
    showDocLinks?: boolean;
    /**
     * Show Label for the features introduced with new authz runtime.
     */
    showStatusLabelForNewAuthzRuntimeFeatures?: boolean;
    /**
     * Hidden userstores
     */
    hiddenUserStores: string[];
    /**
     * System reserved userstores
     */
    systemReservedUserStores: string[];
    /**
     * App Logos
     */
    appLogo: {
        defaultLogoPath: string;
        defaultWhiteLogoPath: string;
    };
    /**
     * Email templates
     */
    emailTemplates: {
        defaultLogoUrl: string;
        defaultWhiteLogoUrl: string;
    };
    /**
     * is XACML connector enabled.
     */
    isXacmlConnectorEnabled?: boolean;
    /**
     * Display name of the console administrator role.
     */
    administratorRoleDisplayName?: string;
    /**
     * Whether to consider the role claim as the group claim.
     */
    useRoleClaimAsGroupClaim?: boolean;
    /**
     * Feature configs related to governance connectors.
     */
    governanceConnectors?: GovernanceConnectorsFeatureConfig;

    /**
     * Configurations for IDP templates.
     */
    connectionTemplates?: any;
    /**
     * Config to check whether consent is required for trusted apps.
     */
    isTrustedAppConsentRequired?: boolean;
    /**
     * Config to check whether the multiple emails and mobile numbers per user feature is enabled.
     */
    isMultipleEmailsAndMobileNumbersEnabled?: boolean;
    /**
     * Overridden Scim2 user schema URI.
     * If the value is not overridden, the default SCIM2 user schema URI is returned.
     */
    userSchemaURI?: string;
    /**
     * Password policy configs.
     */
    passwordPolicyConfigs: PasswordPolicyConfigsInterface;
    /**
     * Config to check whether the WS-Federation protocol template is enabled in the application creation wizard.
     */
    isWSFedProtocolTemplateEnabled?: boolean;
     /**
     * Multi-tenancy related configurations.
     */
    multiTenancy: MultiTenancyConfigInterface;
    /**
     * Async Operation Polling Interval.
     */
    asyncOperationStatusPollingInterval: number;
    /**
     * Custom content configurations.
     */
    customContent: CustomContentConfigInterface;
    /**
     * Privacy policy URL.
     */
    privacyPolicyUrl?: string;
    /**
     * Terms of service URL.
     */
    termsOfUseUrl?: string;
    /**
     * User survey banner configurations.
     */
    userSurveyBanner: {
        buttonText: string;
        description: string;
        enabled: boolean;
        title: string;
        url: string;
    };
    /**
     * Rebranding announcement banner configurations.
     */
    rebrandingBanner: {
        announcementUrl: string;
        buttonText: string;
        description: string;
        enabled: boolean;
        subDescription: string;
        title: string;
    };
    /**
     * Flow execution configurations.
     */
    flowExecution: {
        enableLegacyFlows: boolean;
        enableLegacySelfRegistrationFlow?: boolean;
        enableLegacyInvitedUserRegistrationFlow?: boolean;
        enableLegacyPasswordRecoveryFlow?: boolean;
        /**
         * Limits of decision steps. They match the server's own configuration, which validates them on save.
         */
        conditionalBranching?: {
            /**
             * Maximum number of decision steps in a flow.
             */
            maxDecisionNodes?: number;
            /**
             * Maximum number of condition groups, combined with OR, in a branch's rule.
             */
            maxRulesCombinedWithOr?: number;
            /**
             * Maximum number of conditions, combined with AND, in a condition group.
             */
            maxExpressionsCombinedWithAnd?: number;
        };
        /**
         * Limits of flow variables. They match the server's own configuration, which validates them on save.
         */
        variables?: {
            /**
             * Maximum number of headers a flow may define.
             */
            maxHeaders?: number;
            /**
             * Maximum number of runtime values a flow may define.
             */
            maxRuntimeValues?: number;
            /**
             * Maximum length of a value, or of an entry of an array value.
             */
            maxValueLength?: number;
            /**
             * Maximum number of entries in an array value.
             */
            maxArraySize?: number;
        };
    };
    /**
     * Enable legacy session bound token behaviour.
     */
    enableLegacySessionBoundTokenBehaviour: boolean;
    /**
     * Disable email template feature for free tier tenants.
     */
    disableEmailTemplateForFreeTier: boolean;
    /**
     * Flag to check whether the password reset enforcer authenticator is enabled.
     */
    isPasswordResetEnforcerEnabled?: boolean;
    /**
     * Flag to check whether the password reset enforcement scope configuration is enabled.
     */
    isPasswordResetEnforcementScopeEnabled?: boolean;
}

/**
 * API resource management UI configurations.
 */
interface APIResourceManagementUIConfigInterface {
    /**
     * Per-resource block entries. A resource is blocked for a tenant if it is listed here
     * and the tenant is not in the entry's `allowed_tenants` list.
     */
    blockedAPIResources?: APIResourceBlockEntryInterface[];
}

/**
 * Single blocked API resource entry.
 */
export interface APIResourceBlockEntryInterface {
    /**
     * Tenant domains for which the block does not apply. When empty or omitted, the block applies
     * to all tenants.
     */
    allowed_tenants?: string[];
    /**
     * API resource ID (UUID) of the resource to block.
     */
    api_id?: string;
}

/**
 * Password policy configs interface.
 */
interface PasswordPolicyConfigsInterface {
    /**
     * Maximum password length.
     */
    maxPasswordAllowedLength: number;
}

/**
 * Interface for IDP template configurations.
 */
interface IdentityProviderTemplatesConfigInterface {
    /**
     * Apple template config.
     */
    apple: IdentityProviderTemplateConfigInterface;
    /**
     * Enterprise OIDC template config.
     */
    enterpriseOIDC: IdentityProviderTemplateConfigInterface;
    /**
     * Enterprise SAML template config.
     */
    enterpriseSAML: IdentityProviderTemplateConfigInterface;
    /**
     * Facebook template config.
     */
    facebook: IdentityProviderTemplateConfigInterface;
    /**
     * Google template config.
     */
    google: IdentityProviderTemplateConfigInterface;
    /**
     * GitHub template config.
     */
    github: IdentityProviderTemplateConfigInterface;
    /**
     * Microsoft template config.
     */
    microsoft: IdentityProviderTemplateConfigInterface;
}

/**
 * Interface for IDP template config.
 */
interface IdentityProviderTemplateConfigInterface {
    /**
     * Is the IDP enabled.
     */
    enabled: boolean;
}

/**
 * Service resource endpoints config.
 */
export interface ServiceResourceEndpointsInterface extends AgentsResourceEndpointsInterface,
    ClaimResourceEndpointsInterface,
    CertificatesResourceEndpointsInterface,
    GroupsResourceEndpointsInterface,
    ServerConfigurationsResourceEndpointsInterface,
    UsersResourceEndpointsInterface,
    UserstoreResourceEndpointsInterface,
    RolesResourceEndpointsInterface,
    ApplicationsResourceEndpointsInterface,
    ConnectionResourceEndpointsInterface,
    DevicePoliciesResourceEndpointsInterface,
    DevicesResourceEndpointsInterface,
    ScopesResourceEndpointsInterface,
    SecretsManagementEndpoints,
    OrganizationResourceEndpointsInterface,
    TenantResourceEndpointsInterface,
    ValidationServiceEndpointsInterface,
    CustomerDataServiceEndpointsInterface,
    BrandingPreferenceResourceEndpointsInterface,
    ExtensionTemplatesEndpointsInterface,
    ApplicationsTemplatesEndpointsInterface,
    SMSTemplateResourceEndpointsInterface,
    ActionsResourceEndpointsInterface,
    PolicyAdministrationEndpointsInterface,
    WorkflowsResourceEndpointsInterface,
    WorkflowAssociationsResourceEndpointsInterface,
    WorkflowRequestsResourceEndpointsInterface,
    RulesEndpointsInterface,
    RemoteLoggingResourceEndpointsInterface,
    FlowBuilderCoreResourceEndpointsInterface,
    FlowExtensionResourceEndpointsInterface,
    ConsentMgtResourceEndpointsInterface {

    CORSOrigins: string;
    presentationDefinitions: string;
    copilot: string;
    // TODO: Remove this endpoint and use ID token to get the details
    me: string;
    saml2Meta: string;
    wellKnown: string;
    asyncStatus: string;
}

export interface ResourceEndpointsInterface {
    [key: string]: string;
}

export interface RouteConfigInterface {
    organizationEnabledRoutes: Record<string, string>;
}

/**
 * Interface for custom content configurations.
 */
export interface CustomContentConfigInterface {
    /**
     * Maximum file size allowed for custom content.
     */
    maxFileSize?: number;
}
