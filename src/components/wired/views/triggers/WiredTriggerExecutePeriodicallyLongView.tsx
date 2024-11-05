import { FC, useEffect, useState } from 'react';
import { FriendlyTime, LocalizeText, WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredTriggerBaseView } from './WiredTriggerBaseView';

export const WiredTriggerExecutePeriodicallyLongView: FC<{}> = props =>
{
    const [ time, setTime ] = useState(1);
    const { intParams } = useWired();

    useEffect(() =>
    {
        setTime((intParams.length > 0) ? intParams[0] : 0);
    }, [ intParams ]);

    return (
        <WiredTriggerBaseView inputs={[
            {
                type: 'slider',
                label: LocalizeText('wiredfurni.params.setlongtime', [ 'time' ], [ FriendlyTime.format(time * 5).toString() ]),
                min: 1,
                max: 120,
                intParamIndex: 0
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } />
    );
};
