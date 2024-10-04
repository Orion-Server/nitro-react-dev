import { FC } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredAddonBaseView } from './WiredAddonBaseView';

export const WiredAddonIneditedActionView: FC<{}> = props =>
{
    const save = () => {};

    return (
        <WiredAddonBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } save={ save } />
    );
};
