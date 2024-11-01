import { FC, useEffect } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredActionBaseView } from './WiredActionBaseView';
import { WiredAdvancedSlider, WiredAdvancedSliderOptions } from '../../../../common';
import { useWired } from '../../../../hooks';

export const WiredActionItemToUser: FC<{}> = props =>
{
    const { trigger = null, advancedData, setAdvancedData = null } = useWired();

    const save = () => {}

    useEffect(() => {
        if(!trigger) return;

        setAdvancedData((trigger.advancedData.length > 0) ? trigger.advancedData : []);
    }, [ trigger ])

    return (
        <WiredActionBaseView
            requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID }
            hasSpecialInput={ false }
            save={ save }
            advancedSettings={{
                alwaysShow: true,
                values: advancedData,
                onSelectedOptionsChanged: setAdvancedData,
                titles: [ 'Os itens em movimento:', 'O usuário alvo:' ],
                options: [
                    [
                        WiredAdvancedSliderOptions.USE_CHOSEN_FURNIS,
                        WiredAdvancedSliderOptions.USE_SELECTOR_FURNIS,
                        WiredAdvancedSliderOptions.USE_SIGNAL_FURNIS,
                        WiredAdvancedSliderOptions.USE_ACTIVATION_ITEMS
                    ],
                    [
                        WiredAdvancedSliderOptions.USE_ACTIVATION_USER,
                        WiredAdvancedSliderOptions.USE_SELECTOR_USERS,
                        WiredAdvancedSliderOptions.USE_SIGNAL_USERS
                    ]
                ]
            }}
        >

        </WiredActionBaseView>
    );
};
