import { WiredAddonLayout } from '../../../../api';
import { WiredAddonAnimationTime } from './WiredAddonAnimationTime';
import { WiredAddonIneditedActionView } from './WiredAddonIneditedActionView';
import { WiredAddonRandomActionView } from './WiredAddonRandomActionView';
import { WiredAddonCarryHabbos } from './WiredAddonCarryHabbos';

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
    }

    return null;
};
