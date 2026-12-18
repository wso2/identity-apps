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

import { AddAdministratorModes, AdministratorGroups } from "../../models/ui";
import {
    AddAdministratorModesContextInterface,
    resolveAddAdministratorModes
} from "../resolve-add-administrator-modes";

const rootOrg: AddAdministratorModesContextInterface = {
    isFirstLevelOrganization: true,
    isInvitedAdminEnabled: true,
    isPrivilegedUsersEnabled: true,
    isSubOrganization: false,
    selectedAdministratorGroup: AdministratorGroups.ADMINISTRATORS
};

describe("resolveAddAdministratorModes", () => {
    it("offers only inviting on the product's administrators list", () => {
        expect(resolveAddAdministratorModes(rootOrg)).toEqual([ AddAdministratorModes.AddExternal ]);
    });

    it("offers nothing on the product's administrators list when inviting is disabled", () => {
        expect(resolveAddAdministratorModes({ ...rootOrg, isInvitedAdminEnabled: false })).toEqual([]);
    });

    it("offers only existing users on the organization's list", () => {
        expect(resolveAddAdministratorModes({
            ...rootOrg,
            selectedAdministratorGroup: AdministratorGroups.PRIVILEGED_USERS
        })).toEqual([ AddAdministratorModes.AddExisting ]);
    });

    it("offers inviting when privileged users are disabled", () => {
        expect(resolveAddAdministratorModes({ ...rootOrg, isPrivilegedUsersEnabled: false }))
            .toEqual([ AddAdministratorModes.AddExternal ]);
    });

    it("falls back to existing users when nothing else applies", () => {
        expect(resolveAddAdministratorModes({
            ...rootOrg,
            isInvitedAdminEnabled: false,
            isPrivilegedUsersEnabled: false
        })).toEqual([ AddAdministratorModes.AddExisting ]);
    });

    it("offers existing users and parent users in a sub organization", () => {
        expect(resolveAddAdministratorModes({
            ...rootOrg,
            isFirstLevelOrganization: false,
            isSubOrganization: true,
            selectedAdministratorGroup: AdministratorGroups.ACTIVE_USERS
        })).toEqual([ AddAdministratorModes.AddExisting, AddAdministratorModes.InviteParentUser ]);
    });
});
