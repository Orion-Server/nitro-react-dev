import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredAddonBaseView } from './WiredAddonBaseView';

export const WiredAddonRandomActionView: FC<{}> = props =>
{
    const [ actions, setActions ] = useState(0);
    const [ avoidLastExecutionActions, setAvoidLastExecutionActions ] = useState(0);
    const { intParams } = useWired();

    useEffect(() =>
    {
        setActions((intParams.length > 0) ? intParams[0] : 1);
        setAvoidLastExecutionActions((intParams.length > 1) ? intParams[1] : 0);
    }, [ intParams ]);

    return (
        <WiredAddonBaseView inputs={[
            { type: 'slider', label: `Quantidade de Efeitos: ${actions}`, min: 1, max: 50, step: 1, intParamIndex: 0 },
            { type: 'slider', label: `Evitar Efeitos: ${avoidLastExecutionActions}`, min: 0, max: 50, step: 1, intParamIndex: 1 }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } />
    );
};
