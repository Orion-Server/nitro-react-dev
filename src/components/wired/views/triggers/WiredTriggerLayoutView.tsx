import { WiredTriggerLayout } from '../../../../api';
import { WiredTriggerAvatarEnterRoomView } from './WiredTriggerAvatarEnterRoomView';
import { WiredTriggerAvatarLeavesRoomView } from './WiredTriggerAvatarLeavesRoomView';
import { WiredTriggerAvatarSaysSomethingView } from './WiredTriggerAvatarSaysSomethingView';
import { WiredTriggerAvatarWalksOffFurniView } from './WiredTriggerAvatarWalksOffFurniView';
import { WiredTriggerAvatarWalksOnFurniView } from './WiredTriggerAvatarWalksOnFurni';
import { WiredTriggerBotReachedAvatarView } from './WiredTriggerBotReachedAvatarView';
import { WiredTriggerBotReachedStuffView } from './WiredTriggerBotReachedStuffView';
import { WiredTriggerCollisionView } from './WiredTriggerCollisionView';
import { WiredTriggerExecuteOnceView } from './WiredTriggerExecuteOnceView';
import { WiredTriggerExecutePeriodicallyLongView } from './WiredTriggerExecutePeriodicallyLongView';
import { WiredTriggerExecutePeriodicallyShortView } from './WiredTriggerExecutePeriodicallyShortView';
import { WiredTriggeExecutePeriodicallyView } from './WiredTriggerExecutePeriodicallyView';
import { WiredTriggerFurniClicked } from './WiredTriggerFurniClicked';
import { WiredTriggerGameEndsView } from './WiredTriggerGameEndsView';
import { WiredTriggerGameStartsView } from './WiredTriggerGameStartsView';
import { WiredTriggerItemStateUpdated } from './WiredTriggerItemStateUpdated';
import { WiredTriggeScoreAchievedView } from './WiredTriggerScoreAchievedView';
import { WiredTriggerToggleFurniView } from './WiredTriggerToggleFurniView';
import { WiredTriggerUserPerformsAction } from './WiredTriggerUserPerformsAction';
import {WiredTriggerCounterReachesTimeView} from "components/wired/views/triggers/WiredTriggerCounterReachesTimeView";
import {WiredTriggerReceiveSignalView} from "components/wired/views/triggers/WiredTriggerReceiveSignalView";

export const WiredTriggerLayoutView = (code: number) =>
{
    switch(code)
    {
        case WiredTriggerLayout.AVATAR_LEAVES_ROOM:
            return <WiredTriggerAvatarLeavesRoomView />;
        case WiredTriggerLayout.FURNI_STATE_CHANGED:
            return <WiredTriggerFurniClicked />;
        case WiredTriggerLayout.ITEM_STATE_UPDATED:
            return <WiredTriggerItemStateUpdated />;
        case WiredTriggerLayout.USER_PERFORMS_ACTION:
            return <WiredTriggerUserPerformsAction />;
        case WiredTriggerLayout.EXECUTE_PERIODICALLY_SHORT:
            return <WiredTriggerExecutePeriodicallyShortView />;

        case WiredTriggerLayout.AVATAR_ENTERS_ROOM:
            return <WiredTriggerAvatarEnterRoomView />;
        case WiredTriggerLayout.AVATAR_SAYS_SOMETHING:
            return <WiredTriggerAvatarSaysSomethingView />;
        case WiredTriggerLayout.AVATAR_WALKS_OFF_FURNI:
            return <WiredTriggerAvatarWalksOffFurniView />;
        case WiredTriggerLayout.AVATAR_WALKS_ON_FURNI:
            return <WiredTriggerAvatarWalksOnFurniView />;
        case WiredTriggerLayout.BOT_REACHED_AVATAR:
            return <WiredTriggerBotReachedAvatarView />;
        case WiredTriggerLayout.BOT_REACHED_STUFF:
            return <WiredTriggerBotReachedStuffView />;
        case WiredTriggerLayout.COLLISION:
            return <WiredTriggerCollisionView />;
        case WiredTriggerLayout.EXECUTE_ONCE:
            return <WiredTriggerExecuteOnceView />;
        case WiredTriggerLayout.EXECUTE_PERIODICALLY:
            return <WiredTriggeExecutePeriodicallyView />;
        case WiredTriggerLayout.EXECUTE_PERIODICALLY_LONG:
            return <WiredTriggerExecutePeriodicallyLongView />;
        case WiredTriggerLayout.GAME_ENDS:
            return <WiredTriggerGameEndsView />;
        case WiredTriggerLayout.GAME_STARTS:
            return <WiredTriggerGameStartsView />;
        case WiredTriggerLayout.SCORE_ACHIEVED:
            return <WiredTriggeScoreAchievedView />;
        case WiredTriggerLayout.TOGGLE_FURNI:
            return <WiredTriggerToggleFurniView />;
        case WiredTriggerLayout.RECEIVE_SIGNAL:
            return <WiredTriggerReceiveSignalView />;
        case WiredTriggerLayout.COUNTER_REACHES_TIME:
            return <WiredTriggerCounterReachesTimeView />;
    }

    return null;
};
