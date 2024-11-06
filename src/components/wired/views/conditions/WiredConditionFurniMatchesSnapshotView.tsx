import { FC} from 'react';
import { LocalizeText, WiredFurniType } from '../../../../api';
import { WiredConditionBaseView } from './WiredConditionBaseView';

export const WiredConditionFurniMatchesSnapshotView: FC<{}> = props =>
{
    return (
        <WiredConditionBaseView inputs={[
            {
                type: 'stack', label: LocalizeText('wiredfurni.params.conditions'), inputs: [
                    {type: 'checkbox', label: LocalizeText('wiredfurni.params.condition.state'), intParamIndex: 0},
                    {type: 'checkbox', label: LocalizeText('wiredfurni.params.condition.direction'), intParamIndex: 1},
                    {type: 'checkbox', label: LocalizeText('wiredfurni.params.condition.position'), intParamIndex: 2},
                    {type: 'checkbox', label: LocalizeText('wiredfurni.params.condition.height'), intParamIndex: 3}
                ]
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID } hasSpecialInput={ true }
        advancedSettings={{
            titles: ['Selecione a fonte do mobi:']
        }}
        />
    );
};
