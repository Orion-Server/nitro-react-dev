import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { Column, Flex, Grid, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import ReactSlider from 'react-slider';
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
        <WiredActionBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID } hasSpecialInput={ true } save={ save } advancedSettings={{titles: ['Selecione a fonte do mobi:']}}>
            <Column gap={ 1 }>
                <Text variant='default' bold>Escolha o tipo:</Text>
                <Flex alignItems="center" gap={ 1 }>
                    <input className="form-check-input" type="radio" name="movementType" id="movementType0" checked={ (movementType === 0) } onChange={ event => setMovementType(0) } />
                    <Text variant='default'>Aumentar</Text>
                </Flex>
                <Flex alignItems="center" gap={ 1 }>
                    <input className="form-check-input" type="radio" name="movementType" id="movementType1" checked={ (movementType === 1) } onChange={ event => setMovementType(1) } />
                    <Text variant='default'>Diminuir</Text>
                </Flex>
                <Flex alignItems="center" gap={ 1 }>
                    <input className="form-check-input" type="radio" name="movementType" id="movementType2" checked={ (movementType === 2) } onChange={ event => setMovementType(2) } />
                    <Text variant='default'>Configurar valor</Text>
                </Flex>
                <hr className="m-0 bg-dark" />
                <Grid columnCount={ 3 } gap={ 1 } alignItems="center" justifyContent="start">
                    <Column size={ 2 } gap={ 1 } grow>
                        <Text variant='default' bold>Selecionar altura:</Text>
                    </Column>
                    <input type="number" max="80" min="0" className="form-control" value={ altitude } onChange={ event => setAltitude(Number(event.target.value)) } />
                </Grid>
                <ReactSlider
                    className={ 'nitro-slider' }
                    min={ 0 }
                    max={ 80 }
                    step={ 0.01 }
                    value={ altitude }
                    onChange={ event => setAltitude(event) } />
            </Column>
        </WiredActionBaseView>
    );
};
