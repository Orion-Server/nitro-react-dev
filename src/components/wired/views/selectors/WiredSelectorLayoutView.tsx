import { WiredSelectorLayoutCode } from '../../../../api';
import {WiredSelectorFurniByType} from "components/wired/views/selectors/WiredSelectorFurniByType";

export const WiredSelectorLayoutView = (code: number) =>
{
    switch(code)
    {
        case WiredSelectorLayoutCode.FURNI_BY_TYPE:
            return <WiredSelectorFurniByType />;
        case WiredSelectorLayoutCode.SELECTED_FURNIS:
            return null;
        case WiredSelectorLayoutCode.USERS_BY_TYPE:
            return null;
        case WiredSelectorLayoutCode.USERS_IN_TEAM:
            return null;
        case WiredSelectorLayoutCode.FURNI_ON_FURNI:
            return null;
        case WiredSelectorLayoutCode.FURNI_FROM_SIGNAL:
            return null;
        case WiredSelectorLayoutCode.FURNI_IN_NEIGHBORHOOD:
            return null;
        case WiredSelectorLayoutCode.FURNI_IN_AREA:
            return null;
        case WiredSelectorLayoutCode.USERS_ON_FURNI:
            return null;
        case WiredSelectorLayoutCode.USERS_PERFORMING_ACTION:
            return null;
        case WiredSelectorLayoutCode.USERS_FROM_SIGNAL:
            return null;
        case WiredSelectorLayoutCode.USERS_BY_NAME:
            return null;
        case WiredSelectorLayoutCode.USERS_IN_NEIGHBORHOOD:
            return null;
        case WiredSelectorLayoutCode.USERS_IN_AREA:
            return null;
        case WiredSelectorLayoutCode.USERS_WITH_HANDITEM:
            return null;
        case WiredSelectorLayoutCode.USERS_IN_GROUP:
            return null;
        case WiredSelectorLayoutCode.FURNI_WITH_ALTITUDE:
            return null;
        case WiredSelectorLayoutCode.REMOTE_SELECTOR:
            return null;
    }

    return null;
};
