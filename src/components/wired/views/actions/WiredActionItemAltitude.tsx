import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredActionBaseView } from './WiredActionBaseView';

export const WiredActionItemAltitude: FC<{}> = props =>
{
    const [ movementType, setMovementType ] = useState(0);
    const [ altitude, setAltitude ] = useState(0);
    const { trigger = null, setIntParams = null, setStringParam } = useWired();

    const save = () => {
        setIntParams([ movementType, altitude ]);
        setStringParam(`${altitude}`)
    }

    useEffect(() =>
    {
        setMovementType((trigger.intData.length > 0) ? trigger.intData[0] : 0);
        setAltitude(!!(trigger.stringData.length) ? Number(trigger.stringData) : 0);
    }, [ trigger ]);

    return (
        <WiredActionBaseView inputs={[
            {
                type: 'radio',
                label: 'Escolha o tipo:',
                intParamIndex: 0,
                options: [
                    'Aumentar',
                    'Diminuir',
                    'Configurar valor'
                ]
            },
            {
                type: 'slider',
                label: 'Selecionar altura:',
                min: 0,
                step: 0.01,
                max: 80,
                showInput: true,
                saveAsStringData: true
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID } advancedSettings={{titles: ['Selecione a fonte do mobi:']}} />
    );
};
