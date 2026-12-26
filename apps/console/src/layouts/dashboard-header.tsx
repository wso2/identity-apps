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

import AISparkleIcon from "@wso2is/admin.copilot.v1/components/ai-sparkle-icon";
import Header from "@wso2is/admin.core.v1/components/header";
import useUserPreferences from "@wso2is/common.ui.v1/hooks/use-user-preferences";
import React, { FunctionComponent, ReactElement } from "react";

/**
 * Dashboard controls that can change independently of the active route.
 */
interface DashboardHeaderPropsInterface {
    /** Whether Copilot is available in the current organization. */
    showCopilot: boolean;
    /** Whether the Copilot panel is open. */
    isCopilotVisible: boolean;
    /** Toggle the Copilot panel. */
    onCopilotToggle: () => void;
}

/**
 * Keep the header independent of location and selected route updates in the dashboard.
 */
const DashboardHeader: FunctionComponent<DashboardHeaderPropsInterface> = ({
    showCopilot,
    isCopilotVisible,
    onCopilotToggle
}: DashboardHeaderPropsInterface): ReactElement => {
    const { leftNavbarCollapsed, setPreferences } = useUserPreferences();

    return (
        <Header
            copilotToggle={ showCopilot ? {
                icon: <AISparkleIcon
                    width={ 20 }
                    height={ 20 }
                    data-componentid="header-copilot-menu-icon"
                />,
                isActive: isCopilotVisible,
                onClick: onCopilotToggle
            } : undefined }
            onCollapsibleHamburgerClick={ () => setPreferences({ leftNavbarCollapsed: !leftNavbarCollapsed }) }
        />
    );
};

export default React.memo(DashboardHeader);
