import { FC } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredAddonBaseView } from './WiredAddonBaseView';

export const WiredAddonCarryHabbos: FC<{}> = props =>
{
    return (
        <WiredAddonBaseView inputs={[
            {
                type: 'radio',
                label: 'Usuários são carregados quando:',
                options: [
                    'estão de pé diretamente sobre o mobi em movimento',
                    'estão de pé no mesmo piso que o mobi em movimento'
                ],
                intParamIndex: 0
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } advancedSettings={{
            alwaysShow: true,
            titles: ['Permitir transporte para:']
        }} />
    );
};
