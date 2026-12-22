/**
 * Copyright (c) 2023-2025, WSO2 LLC. (https://www.wso2.com).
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

import FormControlLabel from "@oxygen-ui/react/FormControlLabel";
import Radio from "@oxygen-ui/react/Radio";
import RadioGroup from "@oxygen-ui/react/RadioGroup";
import { FeatureAccessConfigInterface } from "@wso2is/access-control";
import { AppState, store } from "@wso2is/admin.core.v1/store";
import { userstoresConfig } from "@wso2is/admin.extensions.v1";
import { useGetCurrentOrganizationType } from "@wso2is/admin.organizations.v1/hooks/use-get-organization-type";
import { RemoteUserStoreManagerType } from "@wso2is/admin.userstores.v1/constants/user-store-constants";
import useUserStores from "@wso2is/admin.userstores.v1/hooks/use-user-stores";
import { UserStoreDropdownItem, UserStoreListItem } from "@wso2is/admin.userstores.v1/models/user-stores";
import { IdentifiableComponentInterface } from "@wso2is/core/models";
import React, {
    ChangeEvent,
    FunctionComponent,
    ReactElement,
    useEffect,
    useMemo,
    useState
} from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import AdministratorsList from "./administrators-list/administrators-list";
import InvitedAdministratorsList from "./invited-administrators/invited-administrators-list";
import { AdministratorGroups } from "../../models/ui";

/**
 * Props interface of {@link ConsoleAdministrators}
 */
interface ConsoleAdministratorsInterface extends IdentifiableComponentInterface {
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
const ConsoleAdministrators: FunctionComponent<ConsoleAdministratorsInterface> = (
    props: ConsoleAdministratorsInterface
): ReactElement => {
    const { [ "data-componentid" ]: componentId, isFeatureLocked } = props;

    const { isFirstLevelOrganization, isSubOrganization } = useGetCurrentOrganizationType();
    const { t } = useTranslation();

    const consoleSettingsFeatureConfig: FeatureAccessConfigInterface =
        useSelector((state: AppState) => state?.config?.ui?.features?.consoleSettings);
    const isPrivilegedUsersInConsoleSettingsEnabled: boolean =
        !consoleSettingsFeatureConfig?.disabledFeatures?.includes(
            "consoleSettings.privilegedUsers"
        );

    const [ activeAdministratorGroup, setActiveAdministratorGroup ] =
        useState<string>(isSubOrganization()
            ? AdministratorGroups.ACTIVE_USERS
            : AdministratorGroups.ADMINISTRATORS);

    const organizationName: string = store.getState().auth.tenantDomain;
    const productName: string = useSelector((state: AppState) => state.config.ui.productName);
    const systemReservedUserStores: string[] = useSelector(
        (state: AppState) => state?.config?.ui?.systemReservedUserStores);

    const {
        isLoading: isUserStoreListFetchRequestLoading,
        mutateUserStoreList,
        userStoresList
    } = useUserStores();

    const availableUserStores: UserStoreDropdownItem[] = useMemo(() => {
        const storeOptions: UserStoreDropdownItem[] = [
            {
                key: -1,
                text: userstoresConfig?.primaryUserstoreName,
                value: userstoresConfig?.primaryUserstoreName
            }
        ];

        if (userStoresList && !isUserStoreListFetchRequestLoading) {
            userStoresList?.forEach((store: UserStoreListItem, index: number) => {
                // Skip the remote user store in administrators listing as it is not supporting user listing.
                if (
                    store?.typeName === RemoteUserStoreManagerType.RemoteUserStoreManager ||
                    systemReservedUserStores?.includes(store?.name)
                ) {
                    return;
                }

                if (store?.name?.toUpperCase() !== userstoresConfig?.primaryUserstoreName) {
                    if (store.enabled) {
                        const storeOption: UserStoreDropdownItem = {
                            key: index,
                            text: store.name,
                            value: store.name
                        };

                        storeOptions.push(storeOption);
                    }
                }
            });
        }

        return storeOptions;
    }, [ userStoresList, isUserStoreListFetchRequestLoading ]);

    useEffect(() => {
        mutateUserStoreList();
    }, []);

    const renderSelectedAdministratorGroup = (): ReactElement => {
        switch (activeAdministratorGroup) {
            case AdministratorGroups.ACTIVE_USERS:
                return (
                    <AdministratorsList
                        selectedAdministratorGroup={ activeAdministratorGroup }
                        availableUserStores={ availableUserStores }
                        isFeatureLocked={ isFeatureLocked }
                    />
                );
            case AdministratorGroups.ADMINISTRATORS:
                return (
                    <AdministratorsList
                        selectedAdministratorGroup={ activeAdministratorGroup }
                        availableUserStores={ availableUserStores }
                        isFeatureLocked={ isFeatureLocked }
                    />
                );
            case AdministratorGroups.PRIVILEGED_USERS:
                return (
                    <AdministratorsList
                        selectedAdministratorGroup={ activeAdministratorGroup }
                        availableUserStores={ availableUserStores }
                        isFeatureLocked={ isFeatureLocked }
                    />
                );
            case AdministratorGroups.PENDING_INVITATIONS:
                return (
                    <InvitedAdministratorsList
                        availableUserStores={ availableUserStores }
                        isFeatureLocked={ isFeatureLocked }
                    />
                );
            default:
                return null;
        }
    };

    const renderActiveAdministratorGroups = (): ReactElement => {
        if (
            isFirstLevelOrganization()
            && isPrivilegedUsersInConsoleSettingsEnabled
        ) {
            return (
                <RadioGroup
                    row
                    aria-labelledby="console-administrators-radio-group"
                    className="multi-option-radio-group"
                    defaultValue={ AdministratorGroups.ADMINISTRATORS }
                    name="console-administrators-radio-group"
                    value={ activeAdministratorGroup }
                    onChange={ (_: ChangeEvent<HTMLInputElement>, value: string) => setActiveAdministratorGroup(value) }
                >
                    <FormControlLabel
                        data-componentid={ `${ componentId }-radio-group-administrators` }
                        value={ AdministratorGroups.ADMINISTRATORS }
                        control={ <Radio /> }
                        label={ productName }
                    />
                    <FormControlLabel
                        data-componentid={ `${ componentId }-radio-group-privileged-users` }
                        value={ AdministratorGroups.PRIVILEGED_USERS }
                        control={ <Radio /> }
                        label={ t("common:organizationName", { orgName: organizationName }) }
                    />
                </RadioGroup>
            );
        }

        if (isSubOrganization()) {
            return (
                <RadioGroup
                    row
                    aria-labelledby="console-administrators-radio-group"
                    className="multi-option-radio-group"
                    defaultValue="login"
                    name="console-administrators-radio-group"
                    value={ activeAdministratorGroup }
                    onChange={ (_: ChangeEvent<HTMLInputElement>, value: string) => setActiveAdministratorGroup(value) }
                >
                    <FormControlLabel
                        value={ AdministratorGroups.ACTIVE_USERS }
                        control={ <Radio /> }
                        label="Active Members"
                    />
                    <FormControlLabel
                        value={ AdministratorGroups.PENDING_INVITATIONS }
                        control={ <Radio /> }
                        label="Pending Invitations"
                    />
                </RadioGroup>
            );
        }
    };

    return (
        <div className="console-administrators" data-componentid={ componentId }>
            { renderActiveAdministratorGroups() }
            { renderSelectedAdministratorGroup() }
        </div>
    );
};

/**
 * Default props for the component.
 */
ConsoleAdministrators.defaultProps = {
    "data-componentid": "console-administrators"
};

export default ConsoleAdministrators;
