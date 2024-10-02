import { WiredAddonLayout } from '../../../../api';
import { WiredAddonIneditedActionView } from './WiredAddonIneditedActionView';
import { WiredAddonRandomActionView } from './WiredAddonRandomActionView';

export const WiredAddonLayoutView = (code: number) =>
{
    switch(code)
    {
        case WiredAddonLayout.RANDOM_ACTION:
            return <WiredAddonRandomActionView />;
        case WiredAddonLayout.INEDITED_ACTION:
            return <WiredAddonIneditedActionView />;
    }

    return null;
};
