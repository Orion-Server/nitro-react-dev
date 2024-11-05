import {FC, useEffect, useState} from 'react';
import ReactSlider from 'react-slider';
import {LocalizeText, WiredFurniType} from '../../../../api';
import {Column, Text} from '../../../../common';
import {useWired} from '../../../../hooks';
import {WiredTriggerBaseView} from './WiredTriggerBaseView';

export const WiredTriggeScoreAchievedView: FC<{}> = props => {
    const [points, setPoints] = useState(1);
    const {intParams} = useWired();


    useEffect(() => {
        setPoints((intParams.length > 0) ? intParams[0] : 0);
    }, [intParams]);

    return (
        <WiredTriggerBaseView inputs={[
            {
                type: 'slider',
                label: LocalizeText('wiredfurni.params.setscore', ['points'], [points.toString()]),
                min: 1,
                max: 1000,
                showInput: true,
                intParamIndex: 0
            }
        ]} requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE} hasSpecialInput={true}/>
    );
};
