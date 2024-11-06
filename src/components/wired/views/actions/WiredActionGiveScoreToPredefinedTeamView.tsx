import { FC, useEffect, useState } from 'react';
import { LocalizeText, WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredActionBaseView } from './WiredActionBaseView';

export const WiredActionGiveScoreToPredefinedTeamView: FC<{}> = props =>
{
    const [ points, setPoints ] = useState(1);
    const [ time, setTime ] = useState(1);
    const { intParams = null } = useWired();

    useEffect(() =>
    {
        if(intParams.length >= 2)
        {
            setPoints(intParams[0]);
            setTime(intParams[1]);
        }
        else
        {
            setPoints(1);
            setTime(1);
        }
    }, [ intParams ]);

    return (
        <WiredActionBaseView inputs={[
            {
                type: 'slider',
                label: LocalizeText('wiredfurni.params.setpoints', [ 'points' ], [ points.toString() ]),
                min: 1,
                max: 100,
                intParamIndex: 0
            },
            {
                type: 'slider',
                label: LocalizeText('wiredfurni.params.settimesingame', [ 'times' ], [ time.toString() ]),
                min: 1,
                max: 10,
                intParamIndex: 1
            },
            {
                type: 'radio',
                label: LocalizeText('wiredfurni.params.team'),
                intParamIndex: 2,
                options: [ 'Vermelho', 'Verde', 'Azul', 'Amarelo' ]
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } />
    );
};
