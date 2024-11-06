import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredActionBaseView } from './WiredActionBaseView';
import { Flex, Text } from '../../../../common';
import { useWired } from '../../../../hooks';

const effects: { value: number, name: string }[] = [
    {
        value: 0,
        name: 'Wired Freeze',
    },
    {
        value: 1,
        name: 'Congelado'
    },
    {
        value: 2,
        name: 'Passarinho'
    },
    {
        value: 3,
        name: 'Armadilha'
    },
    {
        value: 4,
        name: 'Amarrado'
    }
];

export const WiredActionFreezeUserView: FC<{}> = props =>
{
    const [ effect, setEffect ] = useState(0);
    const [ removeOnTeleport, setRemoveOnTeleport ] = useState(false);
    const { trigger = null, setIntParams = null } = useWired();

    const save = () => setIntParams([ effect, removeOnTeleport ? 1 : 0 ]);

    useEffect(() => {
        setEffect((trigger.intData.length > 0) ? trigger.intData[0] : 0);
        setRemoveOnTeleport((trigger.intData.length > 1) ? trigger.intData[1] == 1 : false);
    }, [ trigger ]);

    return (
        <WiredActionBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ false } save={ save } advancedSettings={{titles: ['Selecione a fonte do usuário:']}}>
            <Text variant='default' bold>Escolha um efeito:</Text>
            <select className="form-control" name="effect" value={ effect } onChange={ event => setEffect(Number(event.target.value)) }>
                { effects.length > 0 && effects.map(option =>
                    <option className={'bg-dark'} key={ option.value } value={ option.value }>{ option.name }</option>
                ) }
            </select>
            <Flex gap={ 1 }>
                <input className="form-check-input" type="checkbox" name="removeOnTeleport" id="removeOnTeleport" checked={ removeOnTeleport } onChange={ event => setRemoveOnTeleport(event.target.checked) } />
                <label htmlFor="removeOnTeleport">
                    <Text variant='default'>Descongelar ao teletransportar</Text>
                </label>
            </Flex>
        </WiredActionBaseView>
    );
};
