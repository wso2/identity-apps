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

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Autocomplete, {
    AutocompleteInputChangeReason,
    AutocompleteRenderInputParams
} from "@oxygen-ui/react/Autocomplete";
import CircularProgress from "@oxygen-ui/react/CircularProgress";
import Paper from "@oxygen-ui/react/Paper";
import TextField from "@oxygen-ui/react/TextField";
import { BuildingIcon, TilesIcon } from "@oxygen-ui/react-icons";
import { useGetApplication } from "@wso2is/admin.applications.v1/api/use-get-application";
import BrandingAIBanner from "@wso2is/admin.branding.ai.v1/components/branding-ai-banner";
import useAIBrandingPreference from "@wso2is/admin.branding.ai.v1/hooks/use-ai-branding-preference";
import { AppConstants } from "@wso2is/admin.core.v1/constants/app-constants";
import { history } from "@wso2is/admin.core.v1/helpers/history";
import { AppState } from "@wso2is/admin.core.v1/store";
import FeatureFlagLabel from "@wso2is/admin.feature-gate.v1/components/feature-flag-label";
import FeatureFlagConstants from "@wso2is/admin.feature-gate.v1/constants/feature-flag-constants";
import { useGetCurrentOrganizationType } from "@wso2is/admin.organizations.v1/hooks/use-get-organization-type";
import { AlertLevels, FeatureFlagsInterface, IdentifiableComponentInterface } from "@wso2is/core/models";
import { addAlert } from "@wso2is/core/store";
import { DocumentationLink, PageLayout, useDocumentation } from "@wso2is/react-components";
import { AnimatePresence, LayoutGroup, Variants, motion } from "framer-motion";
import debounce, { DebouncedFunc } from "lodash-es/debounce";
import React, {
    FunctionComponent, HTMLProps, MutableRefObject, ReactElement, SyntheticEvent,
    useCallback, useEffect, useMemo, useRef, useState
} from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "redux";
import BrandingCore from "./branding-core";
import { CustomPageEditor } from "./custom-page-editor/custom-page-editor";
import { useApplicationList } from "../../admin.applications.v1/api/application";
import { ApplicationManagementConstants } from "../../admin.applications.v1/constants/application-management";
import { ApplicationListItemInterface } from "../../admin.applications.v1/models/application";
import { AI_BRANDING_FEATURE_ID } from "../constants/ai-branding-constants";
import { BrandingModes, BrandingPreferencesConstants } from "../constants/branding-preferences-constants";
import useBrandingPreference from "../hooks/use-branding-preference";
import "./branding-page-layout.scss";

type BrandingPageLayoutInterface = IdentifiableComponentInterface;

/**
 * Number of applications fetched per page, and the minimum number of selectable applications
 * we want loaded before we stop proactively fetching more (see the dropdown prefetch effect below).
 */
const APPLICATION_LIST_PAGE_SIZE: number = 10;

/**
 * Time to wait before hitting the applications endpoint with the text typed in the dropdown.
 */
const APPLICATION_SEARCH_DEBOUNCE_TIMEOUT: number = 100;

/**
 * Determines whether an application should be selectable in the branding application dropdown,
 * i.e. not a system app, default app, or M2M app.
 *
 * @param application - Application to check.
 * @returns Whether the application is selectable.
 */
const isSelectableApplication = (application: ApplicationListItemInterface): boolean =>
    !ApplicationManagementConstants.SYSTEM_APPS.includes(application?.name) &&
    !ApplicationManagementConstants.DEFAULT_APPS.includes(application?.name) &&
    !(application?.templateId === ApplicationManagementConstants.M2M_APP_TEMPLATE_ID);

const BrandingPageLayout: FunctionComponent<BrandingPageLayoutInterface> = (
    props: BrandingPageLayoutInterface
): ReactElement => {

    const {
        ["data-componentid"]: componentId
    } = props;

    const [ applications, setApplications ] = useState<ApplicationListItemInterface[]>([]);
    const [ hasMoreApplications, setHasMoreApplications ] = useState(true);
    const [ appListOffset, setAppListOffset ] = useState<number>(0);
    const [ shouldFetchApplications, setShouldFetchApplications ] = useState<boolean>(true);
    const [ isApplicationDropdownOpen, setIsApplicationDropdownOpen ] = useState<boolean>(false);
    const [ applicationSearchQuery, setApplicationSearchQuery ] = useState<string>("");
    const [ selectedApplicationOption, setSelectedApplicationOption ] =
        useState<ApplicationListItemInterface>(null);

    const [ appIdFromQueryParam, setAppIdFromQueryParam ] = useState<string | null>(null);

    const {
        data: selectedApplicationData,
        isLoading: isApplicationFetchRequestLoading,
        error: applicationFetchRequestError
    } = useGetApplication(appIdFromQueryParam as string, Boolean(appIdFromQueryParam));

    const { getLink } = useDocumentation();

    const { t } = useTranslation();

    const dispatch: Dispatch = useDispatch();

    const { isSubOrganization } = useGetCurrentOrganizationType();

    const {
        setMergedBrandingPreference
    } = useAIBrandingPreference();

    const {
        brandingMode,
        setBrandingMode,
        selectedApplication,
        setSelectedApplication,
        activeTab,
        updateActiveTab,
        isCustomLayoutEditorEnabled
    } = useBrandingPreference();

    const {
        data: applicationList,
        isLoading: isApplicationListFetchRequestLoading,
        isValidating: isApplicationListFetchRequestValidating,
        error: applicationListFetchRequestError,
        mutate: mutateApplicationList
    } = useApplicationList(
        "templateId",
        APPLICATION_LIST_PAGE_SIZE,
        appListOffset,
        applicationSearchQuery ? `name co ${ applicationSearchQuery }` : null,
        brandingMode === BrandingModes.APPLICATION && shouldFetchApplications
    );

    const brandingDisabledFeatures: string[] = useSelector((state: AppState) =>
        state?.config?.ui?.features?.branding?.disabledFeatures);
    const brandingFeatureFlags: FeatureFlagsInterface[] = useSelector(
        (state: AppState) => state.config.ui.features?.branding?.featureFlags);
    const isApplicationTextBrandingDisabled: boolean = !!brandingDisabledFeatures?.includes(
        FeatureFlagConstants.FEATURE_FLAG_KEY_MAP.APPLICATION_BRANDING_TEXT);

    const [ isBrandingAppsRedirect, setIsBrandingAppsRedirect ] = useState<boolean>(false);

    const animationVariants: Variants = {
        enter: {
            opacity: 0,
            transition: {
                duration: 0.1
            },
            x: 20
        },
        exit: {
            opacity: 0,
            transition: {
                duration: 0.1
            },
            x: -20
        },
        in: {
            opacity: 1,
            transition: {
                delay: 0.2,
                duration: 0.1
            },
            x: 0
        }
    };

    const isInitialApplicationSearch: MutableRefObject<boolean> = useRef<boolean>(true);
    const isApplicationListRequestObserved: MutableRefObject<boolean> = useRef<boolean>(false);

    /**
     * Debounced setter for the application dropdown search term.
     */
    const searchApplications: DebouncedFunc<(query: string) => void> = useCallback(
        debounce((query: string): void => setApplicationSearchQuery(query), APPLICATION_SEARCH_DEBOUNCE_TIMEOUT),
        []
    );

    /**
     * Handles the text typed into the application dropdown. Only user input triggers a search; the
     * resets Material UI performs on selection, blur and close must not clear the current results.
     *
     * @param event - Input change event.
     * @param value - Current input value.
     * @param reason - What caused the input to change.
     */
    const handleApplicationSearchChange = (
        event: SyntheticEvent<Element, Event>,
        value: string,
        reason: AutocompleteInputChangeReason
    ): void => {
        if (reason !== "input") {
            return;
        }

        searchApplications(value.trim());
    };

    /**
     * Options shown in the application dropdown. Filtering by name is done by the applications endpoint,
     * so only the non-selectable applications are dropped here. The selected application is always kept
     * in the list, since Material UI requires the value to be one of the options.
     */
    const applicationDropdownOptions: ApplicationListItemInterface[] = useMemo(() => {
        const selectableApplications: ApplicationListItemInterface[] = applications.filter(isSelectableApplication);

        if (
            selectedApplicationOption &&
            !selectableApplications.some((application: ApplicationListItemInterface) =>
                application.id === selectedApplicationOption.id)
        ) {
            return [ selectedApplicationOption, ...selectableApplications ];
        }

        return selectableApplications;
    }, [ applications, selectedApplicationOption ]);

    useEffect(() => {
        if (!history?.location?.search) {
            return;
        }

        const params: any = new URLSearchParams(history?.location?.search);
        const appIdFromQuery: string | null = params.get("appId");

        if (!appIdFromQuery) {
            return;
        }

        setAppIdFromQueryParam(appIdFromQuery);

        return () => {
            setAppIdFromQueryParam(null);
            setIsBrandingAppsRedirect(false);
            setSelectedApplication(null);
            setBrandingMode(BrandingModes.ORGANIZATION);
        };

    }, [ history?.location?.search ]);

    useEffect(() => {
        isApplicationListRequestObserved.current = false;
    }, [ appListOffset, applicationSearchQuery ]);

    useEffect(() => {
        if (isApplicationListFetchRequestLoading || isApplicationListFetchRequestValidating) {
            isApplicationListRequestObserved.current = true;

            return;
        }

        if (!applicationList) return;

        if (!isApplicationListRequestObserved.current) {
            // Served from the cache without a request, re-fetch before using it.
            isApplicationListRequestObserved.current = true;
            mutateApplicationList();

            return;
        }

        if (applicationListFetchRequestError) return;

        isApplicationListRequestObserved.current = false;

        const updatedApplicationList: ApplicationListItemInterface[] = applicationList.applications;

        setShouldFetchApplications(false);

        setApplications((prevOptions: ApplicationListItemInterface[]) => [
            ...prevOptions,
            ...(updatedApplicationList || [])
        ]);

        let nextFound: boolean = false;

        applicationList?.links?.forEach((link: any) => {
            if (link.rel === "next") {
                setHasMoreApplications(true);
                nextFound = true;
            }
        });

        if (!nextFound) {
            setHasMoreApplications(false);
        }
    }, [ applicationList, isApplicationListFetchRequestLoading, isApplicationListFetchRequestValidating,
        applicationListFetchRequestError ]);

    /**
     * Proactively loads more pages while the dropdown is open and too few selectable
     * (non-system, non-default, non-M2M) applications have been loaded to overflow the
     * scrollable listbox. `InfiniteScroll` only fires its `next` callback on a scroll event,
     * which never happens when M2M apps make up most of a page and too few selectable
     * options remain to overflow the container.
     */
    useEffect(() => {
        if (
            !isApplicationDropdownOpen ||
            !hasMoreApplications ||
            shouldFetchApplications ||
            isApplicationListFetchRequestValidating ||
            brandingMode !== BrandingModes.APPLICATION
        ) {
            return;
        }

        const selectableApplicationsCount: number = applications.filter(isSelectableApplication).length;

        if (selectableApplicationsCount < APPLICATION_LIST_PAGE_SIZE) {
            setAppListOffset((prevOffset: number) => prevOffset + APPLICATION_LIST_PAGE_SIZE);
            setShouldFetchApplications(true);
        }
    }, [ applications, hasMoreApplications, shouldFetchApplications,
        isApplicationListFetchRequestValidating, brandingMode, isApplicationDropdownOpen ]);

    /**
     * Restarts pagination whenever the search term changes, since the search is resolved by the
     * applications endpoint and the previously accumulated pages belong to the previous term.
     */
    useEffect(() => {
        if (isInitialApplicationSearch.current) {
            isInitialApplicationSearch.current = false;

            return;
        }

        setApplications([]);
        setAppListOffset(0);
        setHasMoreApplications(true);
        setShouldFetchApplications(true);
    }, [ applicationSearchQuery ]);

    /**
     * Keeps the option backing the dropdown value in sync with the selected application. The option is
     * held separately from `applications` because a search or a pagination reset can drop it from the
     * loaded pages, which would otherwise blank out the input.
     */
    useEffect(() => {
        if (!selectedApplication) {
            setSelectedApplicationOption(null);

            return;
        }

        if (selectedApplicationOption?.id === selectedApplication) {
            return;
        }

        const matchingApplication: ApplicationListItemInterface = applications?.find(
            (application: ApplicationListItemInterface) => application.id === selectedApplication);

        if (matchingApplication) {
            setSelectedApplicationOption(matchingApplication);
        }
    }, [ selectedApplication, applications ]);

    /**
     * Cancels any pending search on unmount.
     */
    useEffect(() => () => searchApplications.cancel(), []);

    /**
    * Fetch the identity provider id & name when calling the app edit through connected apps
    */
    useEffect(() => {
        if (
            brandingDisabledFeatures.includes(BrandingPreferencesConstants.APP_WISE_BRANDING_FEATURE_TAG) ||
            isApplicationFetchRequestLoading || applicationFetchRequestError
        ) {
            return;
        }

        // Check if application ID from state is available in the application list.
        if (selectedApplicationData?.id === appIdFromQueryParam) {
            setIsBrandingAppsRedirect(true);
            setBrandingMode(BrandingModes.APPLICATION);
            setSelectedApplication(appIdFromQueryParam);

            return;
        }
    }, [ selectedApplicationData, isApplicationFetchRequestLoading, applicationFetchRequestError,
        appIdFromQueryParam ]);

    /**
     * Handles the application list fetch request error.
     */
    useEffect(() => {
        if (!applicationListFetchRequestError) {
            return;
        }

        if (applicationListFetchRequestError.response
            && applicationListFetchRequestError.response.data
            && applicationListFetchRequestError.response.data.description) {
            dispatch(addAlert({
                description: applicationListFetchRequestError.response.data.description,
                level: AlertLevels.ERROR,
                message: t("applications:notifications.fetchApplications" +
                    ".error.message")
            }));

            return;
        }

        dispatch(addAlert({
            description: t("applications:notifications.fetchApplications" +
                ".genericError.description"),
            level: AlertLevels.ERROR,
            message: t("applications:notifications.fetchApplications." +
                "genericError.message")
        }));
    }, [ applicationListFetchRequestError ]);

    /**
     * Handles the branding mode change from application/organization branding.
     *
     * @param event - Click event.
     * @param mode - Branding mode.
     */
    const handleBrandingModeChange = (
        event: React.MouseEvent<HTMLElement>,
        mode: BrandingModes
    ) => {
        if (!mode) return;

        setBrandingMode(mode);
        setMergedBrandingPreference(null);
    };

    const resolveBrandingTitle = (): string => {
        if (brandingDisabledFeatures.includes(BrandingPreferencesConstants.APP_WISE_BRANDING_FEATURE_TAG)) {
            return t("extensions:develop.branding.pageHeader.title");
        }

        if (brandingMode === BrandingModes.APPLICATION) {
            if (appIdFromQueryParam && selectedApplicationData) {
                return t("extensions:develop.branding.pageHeader.preSelectedApplicationBrandingtitle", {
                    appName: selectedApplicationData?.name
                });
            } else {
                return t("extensions:develop.branding.pageHeader.applicationBrandingtitle");
            }

        }

        if (brandingMode === BrandingModes.ORGANIZATION) {
            return t("extensions:develop.branding.pageHeader.organizationBrandingtitle");
        }

        return t("extensions:develop.branding.pageHeader.title");
    };

    const resolveBrandingDescription = (): string => {
        if (brandingDisabledFeatures.includes(BrandingPreferencesConstants.APP_WISE_BRANDING_FEATURE_TAG)) {
            return t("extensions:develop.branding.pageHeader.description");
        }

        if (brandingMode === BrandingModes.APPLICATION) {
            return t("extensions:develop.branding.pageHeader.applicationBrandingDescription");
        }

        return t("extensions:develop.branding.pageHeader.description");
    };

    /**
     * Loads more application options when scrolled to the bottom.
     */
    const loadMoreApplications = () => {
        if (!hasMoreApplications) return;

        setAppListOffset((prevOffset: number) => prevOffset + APPLICATION_LIST_PAGE_SIZE);
        setShouldFetchApplications(true);
    };

    /**
     * Custom listbox component with infinite scroll.
     */
    const customListboxComponent: React.ForwardRefExoticComponent<
        HTMLProps<HTMLDivElement> & React.RefAttributes<HTMLDivElement>
    > = React.forwardRef<HTMLDivElement, HTMLProps<HTMLDivElement>>(
        (listboxProps: React.HTMLProps<HTMLDivElement>, ref: React.ForwardedRef<HTMLDivElement>) => {
            return (
                <div
                    ref={ ref }
                    { ...listboxProps }
                    id="autocomplete-scroll-container"
                    style={ { maxHeight: 250, overflow: "auto" } }
                >
                    <InfiniteScroll
                        dataLength={ applications.length }
                        next={ loadMoreApplications }
                        hasMore={ hasMoreApplications }
                        loader={ <CircularProgress size={ 22 } className="list-item-loader" /> }
                        scrollableTarget="autocomplete-scroll-container" // attach here!
                    >
                        { listboxProps.children }
                    </InfiniteScroll>
                </div>
            );
        }
    );

    return (
        <PageLayout
            pageTitle={ resolveBrandingTitle() }
            bottomMargin={ false }
            backButton={ isBrandingAppsRedirect && {
                "data-componentid": `${componentId}-page-back-button`,
                onClick: () => history.push(AppConstants.getPaths().get("APPLICATION_EDIT")
                    .replace(":id", selectedApplication)),
                text: t("extensions:develop.branding.pageHeader.backButtonText")
            } }
            title={ (
                <div className="title-container">
                    <div className="title-container-heading">
                        <AnimatePresence >
                            <motion.div
                                className="content"
                                key={ resolveBrandingTitle() }
                                initial="enter"
                                animate="in"
                                exit="exit"
                                transition={ {
                                    damping: 50,
                                    stiffness: 400,
                                    type: "spring"
                                } }
                                variants={ animationVariants }>
                                <h1>
                                    { resolveBrandingTitle() }
                                    {
                                        brandingMode === BrandingModes.APPLICATION && (
                                            <FeatureFlagLabel
                                                featureFlags={ brandingFeatureFlags }
                                                featureKey={
                                                    FeatureFlagConstants
                                                        .FEATURE_FLAG_KEY_MAP.BRANDING_STYLES_AND_TEXT_TITLE
                                                }
                                                type="chip"
                                            />
                                        )
                                    }
                                </h1>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    {
                        !brandingDisabledFeatures.includes(
                            BrandingPreferencesConstants.APP_WISE_BRANDING_FEATURE_TAG) && !appIdFromQueryParam && (
                            <div className="branding-mode-container">
                                <LayoutGroup>
                                    <motion.div
                                        initial="enter"
                                        animate="in"
                                        exit="exit"
                                        transition={ {
                                            damping: 50,
                                            stiffness: 400,
                                            type: "spring"
                                        } }
                                        variants={ animationVariants }
                                        layout
                                    >
                                        <Paper
                                            className="branding-mode-toggle-container"
                                            elevation={ 0 }
                                        >
                                            <ToggleButtonGroup
                                                exclusive
                                                onChange={ handleBrandingModeChange }
                                                size="small"
                                                value={ brandingMode }
                                                disabled={ isBrandingAppsRedirect }
                                            >
                                                <ToggleButton
                                                    data-componentid={ `${componentId}-organization-mode-button` }
                                                    value={ BrandingModes.ORGANIZATION }
                                                >
                                                    <BuildingIcon
                                                        className="toggle-button-icon"
                                                        size={ 14 }
                                                    />
                                                    { t("extensions:develop.branding.pageHeader.organization") }
                                                </ToggleButton>
                                                <ToggleButton
                                                    data-componentid={ `${componentId}-application-mode-button` }
                                                    value={ BrandingModes.APPLICATION }
                                                    onClick={ () => {
                                                        isApplicationTextBrandingDisabled &&
                                                        activeTab === BrandingPreferencesConstants.TABS.TEXT_TAB_ID &&
                                                        updateActiveTab(
                                                            BrandingPreferencesConstants.TABS.GENERAL_TAB_ID
                                                        );
                                                    } }
                                                >
                                                    <TilesIcon
                                                        className="toggle-button-icon"
                                                        size={ 14 }
                                                    />
                                                    { t("extensions:develop.branding.pageHeader.application") }
                                                </ToggleButton>
                                            </ToggleButtonGroup>
                                        </Paper>
                                    </motion.div>
                                    {
                                        brandingMode === BrandingModes.APPLICATION &&
                                    !appIdFromQueryParam && (
                                            <motion.div
                                                initial="enter"
                                                animate="in"
                                                exit="exit"
                                                transition={ {
                                                    damping: 50,
                                                    stiffness: 400,
                                                    type: "spring"
                                                } }
                                                variants={ animationVariants }
                                                layout
                                            >
                                                <Autocomplete
                                                    data-componentId={ `${componentId}-application-dropdown` }
                                                    sx={ { width: 190 } }
                                                    readOnly={ isBrandingAppsRedirect }
                                                    clearIcon={ null }
                                                    onOpen={ () => setIsApplicationDropdownOpen(true) }
                                                    onClose={ () => {
                                                        setIsApplicationDropdownOpen(false);
                                                        searchApplications.cancel();
                                                        setApplicationSearchQuery("");
                                                    } }
                                                    options={ applicationDropdownOptions }
                                                    value={ selectedApplicationOption ?? null }
                                                    onChange={ (
                                                        event: SyntheticEvent<Element, Event>,
                                                        application: ApplicationListItemInterface
                                                    ) => {
                                                        setSelectedApplicationOption(application);
                                                        setSelectedApplication(application.id);
                                                        setMergedBrandingPreference(null);
                                                    } }
                                                    isOptionEqualToValue={ (
                                                        option: ApplicationListItemInterface,
                                                        value: ApplicationListItemInterface
                                                    ) =>
                                                        option.id === value.id
                                                    }
                                                    onInputChange={ handleApplicationSearchChange }
                                                    filterOptions={ (options: ApplicationListItemInterface[]) =>
                                                        options
                                                    }
                                                    ListboxComponent={ customListboxComponent }
                                                    loading={
                                                        isApplicationListFetchRequestLoading ||
                                                        isApplicationListFetchRequestValidating
                                                    }
                                                    noOptionsText={ t("common:noResultsFound") }
                                                    getOptionLabel={ (application: ApplicationListItemInterface) =>
                                                        application.name }
                                                    renderInput={ (params: AutocompleteRenderInputParams) => (
                                                        <TextField
                                                            { ...params }
                                                            size="small"
                                                            placeholder={ isBrandingAppsRedirect
                                                                ? applicationList?.applications?.find(
                                                                    (app: ApplicationListItemInterface) =>
                                                                        app.id === selectedApplication)?.name
                                                                : t("extensions:develop.branding.pageHeader." +
                                                                    "selectApplication") }
                                                            margin="none"
                                                        />
                                                    ) }
                                                />
                                            </motion.div>
                                        ) }
                                </LayoutGroup>
                            </div>
                        )
                    }
                </div>
            ) }
            description={ (
                <div className="with-label">
                    <AnimatePresence >
                        <motion.div
                            className="content"
                            key={ resolveBrandingTitle() }
                            initial="enter"
                            animate="in"
                            exit="exit"
                            transition={ {
                                damping: 50,
                                stiffness: 400,
                                type: "spring"
                            } }
                            variants={ animationVariants }>
                            { resolveBrandingDescription() }
                            <DocumentationLink
                                link={ getLink("develop.branding.learnMore") }
                            >
                                { t("common:learnMore") }
                            </DocumentationLink>
                        </motion.div>
                    </AnimatePresence>
                </div>
            ) }
            data-componentid={ `${ componentId }-layout` }
            className="branding-page"
        >
            <LayoutGroup>
                { isCustomLayoutEditorEnabled ? (
                    <CustomPageEditor />
                ) : (
                    <>
                        {
                            !brandingDisabledFeatures?.includes(AI_BRANDING_FEATURE_ID) && !isSubOrganization() && (
                                <BrandingAIBanner
                                    readonly={ brandingMode === BrandingModes.APPLICATION && !selectedApplication }
                                />
                            )
                        }
                        <BrandingCore />
                    </>
                ) }
            </LayoutGroup>
        </PageLayout>
    );
};

/**
 * Default props for the component.
 */
BrandingPageLayout.defaultProps = {
    "data-componentid": "branding-page"
};

export default BrandingPageLayout;
