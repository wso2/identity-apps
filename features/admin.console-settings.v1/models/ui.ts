/**
 * Copyright (c) 2023, WSO2 LLC. (https://www.wso2.com).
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

/**
 * Enum for Console Settings modes.
 */
export enum ConsoleSettingsModes {
    /**
     * Administrators tab mode.
     */
    ADMINISTRATORS = "administrators",
    /**
     * Roles tab mode.
     */
    ROLES = "roles",
    /**
     * Protocol tab mode.
     */
    PROTOCOL = "protocol",
    /**
     * Login flow tab mode.
     */
    LOGIN_FLOW = "login-flow",
    /**
     * Shared access tab mode.
     */
    SHARED_ACCESS = "shared-access"
}

/**
 * Enum for Console Settings tab IDs.
 */
export enum ConsoleSettingsTabIDs {
    /**
     * Administrators tab ID.
     */
    ADMINISTRATORS = 0,
    /**
     * Roles tab ID.
     */
    ROLES = 1,
    /**
     * Protocol tab ID.
     */
    PROTOCOL = 2,
    /**
     * Login flow tab ID.
     */
    LOGIN_FLOW = 3,
    /**
     * Shared access tab ID.
     */
    SHARED_ACCESS = 4
}

/**
 * Administrator lists shown on the Administrators tab.
 */
export enum AdministratorGroups {
    /**
     * The product's administrators.
     */
    ADMINISTRATORS = "administrators",
    /**
     * The organization's users who hold console roles.
     */
    PRIVILEGED_USERS = "privilegedUsers",
    /**
     * Active members of a sub organization.
     */
    ACTIVE_USERS = "activeUsers",
    /**
     * Pending invitations of a sub organization.
     */
    PENDING_INVITATIONS = "pendingInvitations"
}

/**
 * Ways of adding an administrator.
 */
export enum AddAdministratorModes {
    /**
     * Add an existing user as an administrator.
     */
    AddExisting = "addExistingUser",
    /**
     * Invite a user of the parent organization as an administrator.
     */
    InviteParentUser = "inviteParentUser",
    /**
     * Invite an external user as an administrator.
     */
    AddExternal = "addExternalAdmin"
}
