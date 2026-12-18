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

import { AddAdministratorModes, AdministratorGroups } from "../models/ui";

/**
 * Inputs that decide how an administrator can be added.
 */
export interface AddAdministratorModesContextInterface {
    /**
     * Whether the current organization is a first-level organization.
     */
    isFirstLevelOrganization: boolean;
    /**
     * Whether the current organization is a sub organization.
     */
    isSubOrganization: boolean;
    /**
     * Whether organization users can be managed as administrators.
     */
    isPrivilegedUsersEnabled: boolean;
    /**
     * Whether external administrators can be invited.
     */
    isInvitedAdminEnabled: boolean;
    /**
     * Administrator list that is selected.
     */
    selectedAdministratorGroup: string;
}

/**
 * Resolves the ways the Add Administrator button offers. A first-level organization with privileged users lists the
 * product's administrators and the organization's users separately, and each list only offers its own way.
 *
 * @param context - Organization and list state.
 * @returns Modes to offer, in order. Empty when there is nothing to add, so the button is hidden.
 */
export const resolveAddAdministratorModes = (
    context: AddAdministratorModesContextInterface
): AddAdministratorModes[] => {
    const {
        isFirstLevelOrganization,
        isInvitedAdminEnabled,
        isPrivilegedUsersEnabled,
        isSubOrganization,
        selectedAdministratorGroup
    } = context;

    const isAdministratorGroupSelectable: boolean = isFirstLevelOrganization && isPrivilegedUsersEnabled;
    const isPlatformAdministratorsSelected: boolean = isAdministratorGroupSelectable
        && selectedAdministratorGroup === AdministratorGroups.ADMINISTRATORS;
    const isOrganizationUsersSelected: boolean = isAdministratorGroupSelectable
        && selectedAdministratorGroup === AdministratorGroups.PRIVILEGED_USERS;

    const modes: AddAdministratorModes[] = [];

    if (!isSubOrganization && isInvitedAdminEnabled && !isOrganizationUsersSelected) {
        modes.push(AddAdministratorModes.AddExternal);
    }

    if ((isAdministratorGroupSelectable || isSubOrganization) && !isPlatformAdministratorsSelected) {
        modes.push(AddAdministratorModes.AddExisting);
    }

    if (isSubOrganization) {
        modes.push(AddAdministratorModes.InviteParentUser);
    }

    // The product's administrators can only be invited, so there is nothing to add when inviting is disabled.
    if (modes.length === 0 && !isPlatformAdministratorsSelected) {
        modes.push(AddAdministratorModes.AddExisting);
    }

    return modes;
};
