import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredAddonBaseView } from './WiredAddonBaseView';
import { useWired } from '../../../../hooks';

export const WiredAddonExecutionLimitView: FC<{}> = props =>
{
    const [ executionAttempts, setExecutionAttempts ] = useState(0);
    const [ executionTiming, setExecutionTiming ] = useState(0);
    const { intParams } = useWired();

    useEffect(() =>
    {
        setExecutionAttempts((intParams.length > 0) ? intParams[0] : 1);
        setExecutionTiming((intParams.length > 1) ? intParams[1] : 1);
    }, [ intParams ]);

    return (
        <WiredAddonBaseView inputs={[
            { type: 'slider', label: `Quantidade de Execuções: ${executionAttempts}`, min: 1, max: 100, step: 1, intParamIndex: 0 },
            { type: 'slider', label: `Escala de Tempo: ${executionTiming} segundos`, min: 0.5, max: 20, step: 0.5, intParamIndex: 1 }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } />
    );
};
