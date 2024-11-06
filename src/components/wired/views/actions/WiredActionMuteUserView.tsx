import { FC, useEffect, useState } from 'react';
import { GetConfigurationValue, LocalizeText, WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredActionBaseView } from './WiredActionBaseView';

export const WiredActionMuteUserView: FC<{}> = props =>
{
    const [ time, setTime ] = useState(-1);
    const { intParams } = useWired();

    useEffect(() =>
    {
        setTime((intParams.length > 0) ? intParams[0] : 0);
    }, [ intParams ]);

    return (
        <WiredActionBaseView inputs={[
            {
                type: 'slider',
                label: LocalizeText('wiredfurni.params.length.minutes', [ 'minutes' ], [ time.toString() ]),
                min: 1,
                max: 10,
                intParamIndex: 0,
            },
            {
                type: 'string',
                label: LocalizeText('wiredfurni.params.message'),
                maxLength: GetConfigurationValue<number>('wired.action.mute.user.max.length', 100)
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } advancedSettings={{titles: ['Selecione a fonte do usuário:']}} />
    );
};
