import {FC, useEffect, useState} from 'react';
import {LocalizeText, WiredFurniType} from '../../../../api';
import {useWired} from '../../../../hooks';
import {WiredTriggerBaseView} from './WiredTriggerBaseView';

export const WiredTriggerExecutePeriodicallyShortView: FC<{}> = props => {
    const [time, setTime] = useState(1);
    const {intParams} = useWired();

    useEffect(() => {
        setTime((intParams.length > 0) ? intParams[0] : 0);
    }, [intParams]);

    return (
        <WiredTriggerBaseView inputs={[
            {
                type: 'slider',
                label: LocalizeText('wiredfurni.params.setshorttime', ['ms'], [String(time)]),
                min: 50,
                step: 50,
                max: 500,
                intParamIndex: 0
            }
        ]} requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE} hasSpecialInput={true}/>
    );
};
