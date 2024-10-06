import { FC, useEffect } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredActionBaseView } from './WiredActionBaseView';
import { WiredAdvancedSlider, WiredAdvancedSliderOptions } from '../../../../common';
import { useWired } from '../../../../hooks';

export const WiredActionItemToItem: FC<{}> = props =>
{
    const { trigger = null, advancedParams, setAdvancedParams = null } = useWired();

    const save = () => {}

    useEffect(() => {
        if(!trigger) return;

        setAdvancedParams((trigger.advancedParams.length > 0) ? trigger.advancedParams : []);
    }, [ trigger ])

    return (
        <WiredActionBaseView
            requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID }
            hasSpecialInput={ false }
            save={ save }
            advancedSettings={
                <WiredAdvancedSlider
                    alwaysShow={ true }
                    values={ advancedParams }
                    onSelectedOptionsChanged={ setAdvancedParams }
                    titles={ [ 'Os itens em movimento:', 'Os itens alvo:' ] }
                    options={
                        [
                            [
                                WiredAdvancedSliderOptions.USE_CHOSEN_FURNIS,
                                WiredAdvancedSliderOptions.USE_SELECTOR_FURNIS,
                                WiredAdvancedSliderOptions.USE_SIGNAL_FURNIS,
                                WiredAdvancedSliderOptions.USE_ACTIVATION_ITEMS
                            ],
                            [
                                WiredAdvancedSliderOptions.USE_CHOSEN_FURNIS,
                                WiredAdvancedSliderOptions.USE_SELECTOR_FURNIS,
                                WiredAdvancedSliderOptions.USE_SIGNAL_FURNIS,
                                WiredAdvancedSliderOptions.USE_ACTIVATION_ITEMS
                            ]
                        ]
                    }
                />
            }>

        </WiredActionBaseView>
    );
};
