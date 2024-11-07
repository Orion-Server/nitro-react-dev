import { FC, useEffect, useState } from 'react';
import { GetWiredTimeLocale, LocalizeText, WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredConditionBaseView } from './WiredConditionBaseView';

export const WiredConditionTimeElapsedLessView: FC<{negative?: boolean}> = props =>
{
    const [ time, setTime ] = useState(-1);
    const { intParams = null } = useWired();

    useEffect(() =>
    {
        setTime((intParams.length > 0) ? intParams[0] : 0);
    }, [ intParams ]);

    return (
        <WiredConditionBaseView inputs={[
            {
                type: 'slider',
                label: LocalizeText('wiredfurni.params.allowbefore', [ 'seconds' ], [ GetWiredTimeLocale(time) ]),
                min: 1,
                max: 1200,
                intParamIndex: 0
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } />
    );
};
