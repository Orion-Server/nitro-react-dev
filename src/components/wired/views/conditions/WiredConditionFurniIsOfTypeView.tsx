import { FC } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredConditionBaseView } from './WiredConditionBaseView';
import {MatchType} from "common/WiredConditionMatchTypeSelector";

export const WiredConditionFurniIsOfTypeView: FC<{negative?: boolean}> = props =>
{
    return <WiredConditionBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE } hasSpecialInput={ false } save={ null } advancedSettings={{alwaysShow: true, titles: ['Selecione a fonte do mobi:']}} matchTypeStrings={props.negative? MatchType.SOME_OR_NONE_FURNI_NOT : MatchType.ALL_OR_AT_LEAST_ONE_FURNI} />;
};
