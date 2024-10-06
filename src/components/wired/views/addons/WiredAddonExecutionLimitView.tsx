import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredAddonBaseView } from './WiredAddonBaseView';
import { useWired } from '../../../../hooks';
import { Column, Text } from '../../../../common';
import ReactSlider from 'react-slider';

export const WiredAddonExecutionLimitView: FC<{}> = props =>
{
    const [ executionAttemps, setExecutionAttemps ] = useState(0);
    const [ executionTiming, setExecutionTiming ] = useState(0);
    const { trigger = null, setIntParams } = useWired();

    const save = () => { setIntParams([ executionAttemps, executionTiming ]) };

    useEffect(() =>
    {
        setExecutionAttemps((trigger.intData.length > 0) ? trigger.intData[0] : 1);
        setExecutionTiming((trigger.intData.length > 1) ? trigger.intData[1] : 1);
    }, [ trigger ]);

    return (
        <WiredAddonBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } save={ save }>
            <Column gap={ 1 }>
                <Text bold>Quantidade de Execuções: { executionAttemps }</Text>
                <ReactSlider
                    className={ 'nitro-slider' }
                    min={ 1 }
                    max={ 100 }
                    step={ 1 }
                    value={ executionAttemps }
                    onChange={ event => setExecutionAttemps(event) } />
                <hr className="m-0 bg-dark" />
                <Text bold>Escala de Tempo: { executionTiming } segundos</Text>
                <ReactSlider
                    className={ 'nitro-slider' }
                    min={ 0.5 }
                    max={ 20 }
                    step={ 0.5 }
                    value={ executionTiming }
                    onChange={ event => setExecutionTiming(event) } />
            </Column>
        </WiredAddonBaseView>
    );
};
