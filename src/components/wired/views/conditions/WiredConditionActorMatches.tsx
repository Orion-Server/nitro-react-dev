import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { Column, Flex, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredConditionBaseView } from './WiredConditionBaseView';

export const WiredConditionActorMatches: FC<{}> = props =>
{
    const [ type, setType ] = useState<number>(0);
    const { trigger = null, setIntParams = null } = useWired();

    const save = () => setIntParams([ type ]);

    useEffect(() =>
    {
        setType((trigger.intData.length > 0) ? trigger.intData[0] : 0);
    }, [ trigger ]);

    return (
        <WiredConditionBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } save={ save }>
            <Column gap={ 1 }>
                <Text bold>Tipo de Usuário:</Text>
                <Flex alignItems="center">
                    <input className="form-check-input" type="radio" name="type" id="type" checked={ (type === 0) } value={ 0 } onChange={ event => setType(Number(event.target.value)) } />
                    <Text>Habbo</Text>
                </Flex>
                <Flex alignItems="center">
                    <input className="form-check-input" type="radio" name="type" id="type" checked={ (type === 1) } value={ 1 } onChange={ event => setType(Number(event.target.value)) } />
                    <Text>Mascote</Text>
                </Flex>
                <Flex alignItems="center">
                    <input className="form-check-input" type="radio" name="type" id="type" checked={ (type === 2) } value={ 2 } onChange={ event => setType(Number(event.target.value)) } />
                    <Text>Bot</Text>
                </Flex>
            </Column>
        </WiredConditionBaseView>
    );
};
