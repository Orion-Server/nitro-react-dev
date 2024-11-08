import { FC } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredAddonBaseView } from './WiredAddonBaseView';

export const WiredAddonMovementPhysicsView: FC<{}> = props =>
{
    return (
        <WiredAddonBaseView inputs={[
            {
                type: 'stack',
                label: 'Selecione as opções',
                inputs: [
                    {
                        type: 'checkbox',
                        label: 'Manter a altura do mobi',
                        intParamIndex: 0
                    },
                    {
                        type: 'checkbox',
                        label: 'Mover através de mobis',
                        intParamIndex: 1
                    },
                    {
                        type: 'checkbox',
                        label: 'Mover através de usuários',
                        intParamIndex: 2
                    },
                    {
                        type: 'checkbox',
                        label: 'Está bloqueado por mobis',
                        intParamIndex: 3
                    }
                ]
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE } hasSpecialInput={ true } advancedSettings={{
            titles: ['Mover através de mobis:', 'Bloqueado por mobis:', 'Mover através de usuários:']
        }} />
    );
};
