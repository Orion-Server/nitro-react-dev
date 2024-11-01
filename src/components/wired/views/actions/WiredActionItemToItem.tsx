import {FC, useEffect} from 'react';
import {WiredFurniType} from '../../../../api';
import {WiredActionBaseView} from './WiredActionBaseView';
import {WiredAdvancedSliderOptions} from '../../../../common';
import {useWired} from '../../../../hooks';
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredType} from "common/UniversalWiredView";

export const WiredActionItemToItem: FC<{}> = props => {
    const {trigger = null, advancedParams, setAdvancedParams = null} = useWired();

    const save = () => {
    }

    useEffect(() => {
        if (!trigger) return;

        setAdvancedParams((trigger.advancedParams.length > 0) ? trigger.advancedParams : []);
    }, [trigger])

    return (
        <UniversalWiredView
            type={WiredType.ACTION}
            inputs={[
                {label: 'Quantidade de itens a mover', type: 'number', min: 1, max: 100, step: 1},
                {label: 'Texto', type: 'string', placeholder: 'Digite o texto'},
                {label: 'Opção 1', type: 'checkbox'},
                {label: 'Opção 2', type: 'radio', options: ['Opção 1', 'Opção 2', 'Opção 3']},
            ]}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID}
            save={save}
            advancedSettings={{
                alwaysShow: true,
                values: advancedParams,
                onSelectedOptionsChanged: setAdvancedParams,
                titles: ['Os itens em movimento:', 'Os itens alvo:'],
                options: [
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
            }}
        />
    );
};
