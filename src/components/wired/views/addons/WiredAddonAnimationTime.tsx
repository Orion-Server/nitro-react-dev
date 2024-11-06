import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredAddonBaseView } from './WiredAddonBaseView';

export const WiredAddonAnimationTime: FC<{}> = props =>
{
    const [ animationTime, setAnimationTime ] = useState(0);
    const { intParams } = useWired();

    useEffect(() =>
    {
        setAnimationTime((intParams.length > 0) ? intParams[0] : 500);
    }, [ intParams ]);

    return (
        <WiredAddonBaseView inputs={[
            {type: 'slider', label: `Tempo de animação: ${animationTime} milissegundos`, min: 50, step: 50, max: 2000, intParamIndex: 0}
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } />
    );
};
