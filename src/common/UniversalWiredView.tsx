import {WiredAdvancedSliderProps} from "common/WiredAdvancedSlider";
import {Column} from "common/Column";
import {Text} from "common/Text";
import {LocalizeText} from "api";
import {GetWiredTimeLocale} from "api";
import ReactSlider from "react-slider";
import {WiredBaseView} from "components/wired/views/WiredBaseView";
import {FC} from "react";
import {useWired} from "hooks";
import {useEffect} from "react";
import {WiredActionDefinition} from "@orion/nitro-renderer/packages/communication/src/messages";
import {ReactNode} from "react";
import {WiredFurniType} from "api";

export enum WiredType {
    TRIGGER = 'trigger',
    ACTION = 'action',
    CONDITION = 'condition',
    SELECTOR = 'selector',
    EXTRA = 'extra'
}

export type WiredInput = {
    label: string,
} & (
    {
        type: 'string'
        placeholder?: string
    } | {
    type: 'checkbox',
} | {
    type: 'number',
    min?: number,
    max?: number,
    step?: number
} | {
    type: 'select',
    options: string[]
} | {
    type: 'radio',
    options: string[]
} | {
    type: 'autocomplete',
    placeholder?: string,
    options: string[],
    allowNonListed: boolean
} | {
    type: 'label',
});

export interface UniversalWiredViewProps {
    type: WiredType,
    inputs?: [] | WiredInput[],
    advancedSettings?: WiredAdvancedSliderProps,
    hasSpecialInput?: boolean,
    requiresFurni?: number,
    save: () => void
}

export const UniversalWiredView: FC<UniversalWiredViewProps> = (props) => {
    const {
        type,
        advancedSettings = null,
        hasSpecialInput = false,
        requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE,
        inputs = null,
        save = null
    } = props;

    const {trigger = null, actionDelay = 0, setActionDelay = null} = useWired();

    useEffect(() => {
        if (type === WiredType.ACTION) {
            setActionDelay((trigger as WiredActionDefinition).delayInPulses);
        }
    }, [trigger, setActionDelay, type]);

    const extraContent: ReactNode[] = [];

    if (type === WiredType.ACTION) {
        extraContent.push(
            <Column>
                <Text
                    bold>{LocalizeText('wiredfurni.params.delay', ['seconds'], [GetWiredTimeLocale(actionDelay)])}</Text>
                <ReactSlider
                    className={'nitro-slider'}
                    min={0}
                    max={20}
                    value={actionDelay}
                    onChange={event => setActionDelay(event)}/>
            </Column>
        );
    }

    return (<WiredBaseView
        wiredType={type}
        requiresFurni={requiresFurni}
        inputs={inputs}
        save={save}
        hasSpecialInput={hasSpecialInput}
        advancedSettings={advancedSettings}
        extraContent={extraContent}
    />);
}
