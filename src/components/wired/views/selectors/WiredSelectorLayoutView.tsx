import { WiredSelectorLayoutCode } from '../../../../api';
import {WiredSelectorFurniByType} from "components/wired/views/selectors/WiredSelectorFurniByType";
import {WiredSelectorSelectedFurnis} from "components/wired/views/selectors/WiredSelectorSelectedFurnis";
import {WiredSelectorRemoteSelector} from "components/wired/views/selectors/WiredSelectorRemoteSelector";
import {WiredSelectorUsersByType} from "components/wired/views/selectors/WiredSelectorUsersByType";
import {WiredSelectorUsersInTeam} from "components/wired/views/selectors/WiredSelectorUsersInTeam";
import {WiredSelectorFurniOnFurni} from "components/wired/views/selectors/WiredSelectorFurniOnFurni";
import {WiredSelectorFurniFromSignal} from "components/wired/views/selectors/WiredSelectorFurniFromSignal";
import {WiredSelectorFurniInNeighborhood} from "components/wired/views/selectors/WiredSelectorFurniInNeighborhood";
import {WiredSelectorFurniInArea} from "components/wired/views/selectors/WiredSelectorFurniInArea";
import {WiredSelectorUsersOnFurni} from "components/wired/views/selectors/WiredSelectorUsersOnFurni";
import {WiredSelectorUsersPerformingAction} from "components/wired/views/selectors/WiredSelectorUsersPerformingAction";
import {WiredSelectorUsersFromSignal} from "components/wired/views/selectors/WiredSelectorUsersFromSignal";
import {WiredSelectorUsersByName} from "components/wired/views/selectors/WiredSelectorUsersByName";
import {WiredSelectorUsersInNeighborhood} from "components/wired/views/selectors/WiredSelectorUsersInNeighborhood";
import {WiredSelectorUsersInArea} from "components/wired/views/selectors/WiredSelectorUsersInArea";
import {WiredSelectorUsersWithHanditem} from "components/wired/views/selectors/WiredSelectorUsersWithHanditem";
import {WiredSelectorUsersInGroup} from "components/wired/views/selectors/WiredSelectorUsersInGroup";
import { WiredSelectorFurniWithAltitude } from './WiredSelectorFurniWithAltitude';
import {WiredSelectorFilterFurnis} from "components/wired/views/selectors/WiredSelectorFilterFurnis";
import {WiredSelectorFilterUsers} from "components/wired/views/selectors/WiredSelectorFilterUsers";

export const WiredSelectorLayoutView = (code: number) =>
{
    switch(code)
    {
        case WiredSelectorLayoutCode.FURNI_BY_TYPE:
            return <WiredSelectorFurniByType />;
        case WiredSelectorLayoutCode.SELECTED_FURNIS:
            return <WiredSelectorSelectedFurnis />;
        case WiredSelectorLayoutCode.USERS_BY_TYPE:
            return <WiredSelectorUsersByType />;
        case WiredSelectorLayoutCode.USERS_IN_TEAM:
            return <WiredSelectorUsersInTeam />;
        case WiredSelectorLayoutCode.FURNI_ON_FURNI:
            return <WiredSelectorFurniOnFurni />;
        case WiredSelectorLayoutCode.FURNI_FROM_SIGNAL:
            return <WiredSelectorFurniFromSignal />;
        case WiredSelectorLayoutCode.FURNI_IN_NEIGHBORHOOD:
            return <WiredSelectorFurniInNeighborhood />;
        case WiredSelectorLayoutCode.FURNI_IN_AREA:
            return <WiredSelectorFurniInArea />;
        case WiredSelectorLayoutCode.USERS_ON_FURNI:
            return <WiredSelectorUsersOnFurni />;
        case WiredSelectorLayoutCode.USERS_PERFORMING_ACTION:
            return <WiredSelectorUsersPerformingAction />;
        case WiredSelectorLayoutCode.USERS_FROM_SIGNAL:
            return <WiredSelectorUsersFromSignal />;
        case WiredSelectorLayoutCode.USERS_BY_NAME:
            return <WiredSelectorUsersByName />;
        case WiredSelectorLayoutCode.USERS_IN_NEIGHBORHOOD:
            return <WiredSelectorUsersInNeighborhood />;
        case WiredSelectorLayoutCode.USERS_IN_AREA:
            return <WiredSelectorUsersInArea />;
        case WiredSelectorLayoutCode.USERS_WITH_HANDITEM:
            return <WiredSelectorUsersWithHanditem />;
        case WiredSelectorLayoutCode.USERS_IN_GROUP:
            return <WiredSelectorUsersInGroup />;
        case WiredSelectorLayoutCode.FURNI_WITH_ALTITUDE:
            return <WiredSelectorFurniWithAltitude />;
        case WiredSelectorLayoutCode.REMOTE_SELECTOR:
            return <WiredSelectorRemoteSelector />;
        case WiredSelectorLayoutCode.SELECTOR_FILTER_FURNIS:
            return <WiredSelectorFilterFurnis />;
        case WiredSelectorLayoutCode.SELECTOR_FILTER_USERS:
            return <WiredSelectorFilterUsers />;
    }

    return null;
};
