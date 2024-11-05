import { FC, useEffect, useState } from 'react';
import { GetWiredTimeLocale, LocalizeText, WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredTriggerBaseView } from './WiredTriggerBaseView';

export const WiredTriggerExecuteOnceView: FC<{}> = props =>
{
    const [ time, setTime ] = useState(1);
    const { intParams = null } = useWired();

    useEffect(() =>
    {
        setTime((intParams.length > 0) ? intParams[0] : 0);
    }, [ intParams ]);

    return (
        <WiredTriggerBaseView inputs={[
            {
                type: 'slider',
                label: LocalizeText('wiredfurni.params.settime', ['seconds'], [GetWiredTimeLocale(time)]),
                min: 1,
                max: 1200,
                transformTimeView: true,
                intParamIndex: 0
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } />
    );
};
