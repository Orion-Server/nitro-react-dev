import { FC, useEffect, useState } from 'react';
import { LocalizeText, WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredConditionBaseView } from './WiredConditionBaseView';

export const WiredConditionUserCountInRoomView: FC<{negative?: boolean}> = props =>
{
    const [ min, setMin ] = useState(1);
    const [ max, setMax ] = useState(0);
    const { intParams } = useWired();


    useEffect(() =>
    {
        if(intParams.length >= 2)
        {
            setMin(intParams[0]);
            setMax(intParams[1]);
        }
        else
        {
            setMin(1);
            setMax(0);
        }
    }, [ intParams ]);

    return (
        <WiredConditionBaseView inputs={[
            { type: 'slider', label: LocalizeText('wiredfurni.params.usercountmin', [ 'value' ], [ min.toString() ]), min: 1, max: 50, intParamIndex: 0 },
            { type: 'slider', label: LocalizeText('wiredfurni.params.usercountmax', [ 'value' ], [ max.toString() ]), min: 0, max: 125, intParamIndex: 1 }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } />
    );
};
