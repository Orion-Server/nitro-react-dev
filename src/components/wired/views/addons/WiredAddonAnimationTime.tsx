import { FC, useEffect, useState } from 'react';
import ReactSlider from 'react-slider';
import { WiredFurniType } from '../../../../api';
import { Column, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredAddonBaseView } from './WiredAddonBaseView';

export const WiredAddonAnimationTime: FC<{}> = props =>
{
    const [ animationTime, setAnimationTime ] = useState(0);
    const { trigger = null, setIntParams } = useWired();

    const save = () => { setIntParams([ animationTime ]) };

    useEffect(() =>
    {
        setAnimationTime((trigger.intData.length > 0) ? trigger.intData[0] : 500);
    }, [ trigger ]);

    return (
        <WiredAddonBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } save={ save }>
            <Column gap={ 1 }>
                <Text bold>Tempo de animação: { animationTime } milissegundos</Text>
                <ReactSlider
                    className={ 'nitro-slider' }
                    min={ 50 }
                    max={ 2000 }
                    step={ 50 }
                    value={ animationTime }
                    onChange={ event => setAnimationTime(event) } />
            </Column>
        </WiredAddonBaseView>
    );
};
