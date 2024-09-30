import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { Column, Flex, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredTriggerBaseView } from './WiredTriggerBaseView';

export const WiredTriggerItemStateUpdated: FC<{}> = props =>
{
    const [ stateCondition, setStateCondition ] = useState(0);
    const { trigger = null, setStringParam = null, setIntParams = null } = useWired();

    const save = () =>
    {
        setIntParams([ stateCondition ]);
    };

    useEffect(() =>
    {
        setStateCondition((trigger.intData.length > 0) ? trigger.intData[0] : 0);
    }, [ trigger ]);

    return (
        <WiredTriggerBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE } hasSpecialInput={ true } save={ save }>
            <Column gap={ 1 }>
                <Text bold>Selecione uma opção:</Text>
                <Flex alignItems="center" gap={ 1 }>
                    <input className="form-check-input" type="radio" name="stateCondition" id="stateCondition0" checked={ (stateCondition === 0) } onChange={ event => setStateCondition(0) } />
                    <Text>Ativar apenas no estado atual</Text>
                </Flex>
                <Flex alignItems="center" gap={ 1 }>
                    <input className="form-check-input" type="radio" name="stateCondition" id="stateCondition1" checked={ (stateCondition === 1) } onChange={ event => setStateCondition(1) } />
                    <Text>Ativar em todos os estados</Text>
                </Flex>
            </Column>
        </WiredTriggerBaseView>
    );
};
