import { FC } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredConditionBaseView } from './WiredConditionBaseView';
import {MatchType} from "common/WiredConditionMatchTypeSelector";

export const WiredConditionActorIsOnFurniView: FC<{negative?: boolean}> = props =>
{
    return <WiredConditionBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID } hasSpecialInput={ false } advancedSettings={{
        titles: ['Selecione a fonte do mobi:', 'Selecione a fonte do usuário:']
    }} matchTypeStrings={props.negative? MatchType.SOME_OR_NONE_USER_NOT : MatchType.ALL_OR_AT_LEAST_ONE_USER} />;
};
