import { WiredAddonLayout } from '../../../../api';
import { WiredAddonAnimationTime } from './WiredAddonAnimationTime';
import { WiredAddonIneditedActionView } from './WiredAddonIneditedActionView';
import { WiredAddonRandomActionView } from './WiredAddonRandomActionView';
import { WiredAddonCarryHabbos } from './WiredAddonCarryHabbos';
import { WiredAddonCancelAnimationTime } from './WiredAddonCancelAnimationTime';
import { WiredAddonConditionsEvalView } from './WiredAddonConditionsEvalView';
import { WiredAddonExecutionLimitView } from './WiredAddonExecutionLimitView';
import {WiredAddonMovementPhysicsView} from "components/wired/views/addons/WiredAddonMovementPhysicsView";

export const WiredAddonLayoutView = (code: number) =>
{
    switch(code)
    {
        case WiredAddonLayout.RANDOM_ACTION:
            return <WiredAddonRandomActionView />;
        case WiredAddonLayout.INEDITED_ACTION:
            return <WiredAddonIneditedActionView />;
        case WiredAddonLayout.ANIMATION_TIME:
            return <WiredAddonAnimationTime />;
        case WiredAddonLayout.CARRY_HABBOS:
            return <WiredAddonCarryHabbos />;
        case WiredAddonLayout.CANCEL_ANIMATION_TIME:
            return <WiredAddonCancelAnimationTime />;
        case WiredAddonLayout.CONDITIONS_EVAL:
            return <WiredAddonConditionsEvalView />;
        case WiredAddonLayout.EXECUTION_LIMIT:
            return <WiredAddonExecutionLimitView />;
        case WiredAddonLayout.MOVEMENT_PHYSICS:
            return <WiredAddonMovementPhysicsView />;
    }

    return null;
};
