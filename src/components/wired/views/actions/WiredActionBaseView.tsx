import { WiredActionDefinition } from '@orion/nitro-renderer';
import { FC, PropsWithChildren, ReactNode, useEffect } from 'react';
import ReactSlider from 'react-slider';
import { GetWiredTimeLocale, LocalizeText, WiredFurniType } from '../../../../api';
import { Column, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredBaseView } from '../WiredBaseView';
import {WiredAdvancedSliderProps} from "../../../../common";

export interface WiredActionBaseViewProps
{
    hasSpecialInput: boolean;
    advancedSettings?: WiredAdvancedSliderProps;
    requiresFurni: number;
    save: () => void;
}

export const WiredActionBaseView: FC<PropsWithChildren<WiredActionBaseViewProps>> = props =>
{
    const { requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE, save = null, hasSpecialInput = false, children = null, advancedSettings = null } = props;
    const { trigger = null, actionDelay = 0, setActionDelay = null } = useWired();

    useEffect(() =>
    {
        setActionDelay((trigger as WiredActionDefinition).delayInPulses);
    }, [ trigger, setActionDelay ]);

    return (
        <WiredBaseView
            wiredType="action"
            requiresFurni={ requiresFurni }
            save={ save }
            hasSpecialInput={ hasSpecialInput }
            advancedSettings={ advancedSettings }
            extraContent={
                <Column>
                    <Text bold>{ LocalizeText('wiredfurni.params.delay', [ 'seconds' ], [ GetWiredTimeLocale(actionDelay) ]) }</Text>
                    <ReactSlider
                        className={ 'nitro-slider' }
                        min={ 0 }
                        max={ 20 }
                        value={ actionDelay }
                        onChange={ event => setActionDelay(event) } />
                </Column>
            }
        >
            { children }
        </WiredBaseView>
    );
};
