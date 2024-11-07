import { FC, useEffect, useState } from 'react';
import { LocalizeText, WiredFurniType } from '../../../../api';
import { Column, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredConditionBaseView } from './WiredConditionBaseView';
import {MatchType} from "common/WiredConditionMatchTypeSelector";

export const WiredConditionActorIsWearingEffectView: FC<{negative?: boolean}> = props =>
{
    const [ effect, setEffect ] = useState(-1);
    const { trigger = null, setIntParams = null } = useWired();

    const save = () => setIntParams([ effect ]);

    useEffect(() =>
    {
        setEffect(trigger?.intData[0] ?? 0);
    }, [ trigger ]);

    return (
        <WiredConditionBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } save={ save } advancedSettings={{titles: ['Selecione a fonte do usuário:']}} matchTypeStrings={props.negative? MatchType.SOME_OR_NONE_USER_NOT : MatchType.ALL_OR_AT_LEAST_ONE_USER} >
            <Column gap={ 1 }>
                <Text variant='default' bold>{ LocalizeText('wiredfurni.tooltip.effectid') }</Text>
                <input type="number" className="form-control " value={ effect } onChange={ event => setEffect(parseInt(event.target.value)) } />
            </Column>
        </WiredConditionBaseView>
    );
};
