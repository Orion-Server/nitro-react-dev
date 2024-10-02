import { FC, useEffect, useState } from 'react';
import ReactSlider from 'react-slider';
import { WiredFurniType } from '../../../../api';
import { Column, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredAddonBaseView } from './WiredAddonBaseView';

export const WiredAddonRandomActionView: FC<{}> = props =>
{
    const [ actions, setActions ] = useState(0);
    const [ avoidLastExecutionActions, setAvoidLastExecutionActions ] = useState(0);
    const { trigger = null, setIntParams } = useWired();

    const save = () => { setIntParams([ actions, avoidLastExecutionActions ]) };

    useEffect(() =>
    {
        setActions((trigger.intData.length > 0) ? trigger.intData[0] : 1);
        setAvoidLastExecutionActions((trigger.intData.length > 1) ? trigger.intData[1] : 0);
    }, [ trigger ]);

    return (
        <WiredAddonBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } save={ save }>
            <Column gap={ 1 }>
                <Text bold>Selecione { actions } efeitos</Text>
                <ReactSlider
                    className={ 'nitro-slider' }
                    min={ 1 }
                    max={ 50 }
                    value={ actions }
                    onChange={ event => setActions(event) } />
            </Column>
            <hr className="m-0 bg-dark" />
            <Column gap={ 1 }>
                <Text bold>Evitar os efeitos das últimas { avoidLastExecutionActions } execuções</Text>
                <ReactSlider
                    className={ 'nitro-slider' }
                    min={ 0 }
                    max={ 50 }
                    value={ avoidLastExecutionActions }
                    onChange={ event => setAvoidLastExecutionActions(event) } />
            </Column>
        </WiredAddonBaseView>
    );
};
