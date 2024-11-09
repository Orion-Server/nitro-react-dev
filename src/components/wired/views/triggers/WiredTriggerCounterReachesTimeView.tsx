import { FC, useEffect, useState } from 'react';
import { WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredTriggerBaseView } from './WiredTriggerBaseView';

export const WiredTriggerCounterReachesTimeView: FC<{}> = props =>
{
    const [ minutes, setMinutes ] = useState(0);
    const [ seconds, setSeconds ] = useState(0);

    const { intParams } = useWired();

    useEffect(() =>
    {
        setMinutes((intParams.length > 0) ? intParams[0] : 0);
        setSeconds((intParams.length > 1) ? intParams[1] / 2 : 0);
    }, [ intParams ]);

    return (
        <WiredTriggerBaseView inputs={[
            {
                type: 'slider',
                label: `Passaram ${ minutes } minutos`,
                min: 0,
                max: 99,
                intParamIndex: 0
            },
            {
                type: 'slider',
                label: `Passaram ${ seconds } segundos`,
                min: 0,
                max: 119,
                intParamIndex: 1
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE } hasSpecialInput={ true } advancedSettings={{
            titles: ['Selecione a fonte do mobi:']
        }} />
    );
};
