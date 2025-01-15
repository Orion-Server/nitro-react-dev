import {FC} from 'react';
import {WiredFurniType} from '../../../../api';
import {WiredTriggerBaseView} from './WiredTriggerBaseView';

export const WiredTriggerItemStateUpdated: FC<{}> = props => {
    return (
        <WiredTriggerBaseView inputs={[
            {
                type: 'stack',
                label: 'Selecione uma opção',
                inputs: [
                    {
                        type: 'radio',
                        options: ['Ativar apenas no estado atual', 'Ativar em todos os estados'],
                        intParamIndex: 0
                    }
                ]
            }
        ]} requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE} hasSpecialInput={true} advancedSettings={{titles: ['Selecione a fonte do mobi']}} />
    );
};
