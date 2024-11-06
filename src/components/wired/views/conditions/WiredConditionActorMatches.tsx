import {FC} from 'react';
import {WiredFurniType} from '../../../../api';
import {WiredConditionBaseView} from './WiredConditionBaseView';

export const WiredConditionActorMatches: FC<{}> = props => {
    return (
        <WiredConditionBaseView inputs={[
            {
                type: 'radio',
                label: 'Tipo de Usuário:',
                options: [
                    'Habbo',
                    'Mascote',
                    'Bot'
                ], intParamIndex: 0
            }
        ]} requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE} hasSpecialInput={true}/>
    );
};
