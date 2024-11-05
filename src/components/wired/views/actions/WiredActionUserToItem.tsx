import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { Column, Flex, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredActionBaseView } from './WiredActionBaseView';

export const WiredActionUserToItem: FC<{}> = props =>
{
    const [ onUserWalking, setOnUserWalking ] = useState(0);
    const { trigger = null, setIntParams = null } = useWired();

    const save = () => setIntParams([ onUserWalking ]);

    useEffect(() =>
    {
        setOnUserWalking((trigger.intData.length > 0) ? trigger.intData[0] : 0);
    }, [ trigger ]);

    return (
        <WiredActionBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID } hasSpecialInput={ true } save={ save } advancedSettings={{alwaysShow: true, titles: ['Selecione a fonte do usuário:', 'Selecione a fonte do mobi:']}}>
            <Column gap={ 1 }>
                <Text bold>Se o usuário estivesse andando:</Text>
                <Flex alignItems="center" gap={ 1 }>
                    <input className="form-check-input" type="radio" name="onUserWalking" id="onUserWalking0" checked={ (onUserWalking === 0) } onChange={ event => setOnUserWalking(0) } />
                    <Text>Continuar andando se for movido para junto do alvo</Text>
                </Flex>
                <Flex alignItems="center" gap={ 1 }>
                    <input className="form-check-input" type="radio" name="onUserWalking" id="onUserWalking1" checked={ (onUserWalking === 1) } onChange={ event => setOnUserWalking(1) } />
                    <Text>Continuar andando</Text>
                </Flex>
                <Flex alignItems="center" gap={ 1 }>
                    <input className="form-check-input" type="radio" name="onUserWalking" id="onUserWalking2" checked={ (onUserWalking === 2) } onChange={ event => setOnUserWalking(2) } />
                    <Text>Parar de andar</Text>
                </Flex>
            </Column>
        </WiredActionBaseView>
    );
};
