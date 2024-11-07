import {FC} from 'react';
import {WiredFurniType} from '../../../../api';
import {WiredConditionBaseView} from './WiredConditionBaseView';
import {MatchType} from "common/WiredConditionMatchTypeSelector";

export const WiredConditionActorMatches: FC<{negative?: boolean}> = props => {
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
        ]} requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE} hasSpecialInput={true} matchTypeStrings={props.negative? MatchType.SOME_OR_NONE_USER_NOT : MatchType.ALL_OR_AT_LEAST_ONE_USER} />
    );
};
