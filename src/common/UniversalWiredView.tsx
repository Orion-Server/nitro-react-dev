import {WiredAdvancedSliderProps} from "common/WiredAdvancedSlider";
import {Column} from "common/Column";
import {Text} from "common/Text";
import {LocalizeText} from "api";
import {GetWiredTimeLocale} from "api";
import {WiredBaseView} from "components/wired/views/WiredBaseView";
import {FC} from "react";
import {useWired} from "hooks";
import {useEffect} from "react";
import {WiredActionDefinition} from "@orion/nitro-renderer/packages/communication/src/messages";
import {ReactNode} from "react";
import {WiredFurniType} from "api";
import {InputRange} from "common/InputRange";

export enum WiredType {
    TRIGGER = 'trigger',
    ACTION = 'action',
    CONDITION = 'condition',
    SELECTOR = 'selector',
    EXTRA = 'addon'
}

export type WiredInput = {
    label?: string,
} & (
{
    type: 'string'
    placeholder?: string
    maxLength?: number
} | {
    type: 'text',
    placeholder?: string
} | {
    type: 'checkbox',
    intParamIndex: number
} | {
    type: 'number',
    min?: number,
    max?: number,
    step?: number,
    intParamIndex: number
} | {
    type: 'select',
    options: string[],
    intParamIndex: number
} | {
    type: 'radio',
    options: string[],
    intParamIndex: number
} | {
    type: 'autocomplete',
    placeholder?: string,
    options: string[],
    allowNonListed: boolean
} | {
    type: 'stack',
    inputs: WiredInput[]
} | ({
    type: 'slider',
    min: number,
    max: number,
    step?: number,
    transformTimeView?: boolean,
    showInput?: boolean
} & ({ intParamIndex: number, saveAsStringData?: never } | { saveAsStringData: true, intParamIndex?: never })) | {
    type: 'botName',
}
    );

export interface UniversalWiredViewProps {
    type: WiredType,
    inputs?: [] | WiredInput[],
    advancedSettings?: WiredAdvancedSliderProps,
    hasSpecialInput?: boolean,
    beforeInputs?: ReactNode,
    requiresFurni?: number,
    save?: () => void,
    children?: ReactNode,
    beforeAdvancedSliders?: ReactNode[],
    afterAdvancedSliders?: ReactNode[],
    customWidth?: number
}

export const UniversalWiredView: FC<UniversalWiredViewProps> = (props) => {
    const {
        type,
        advancedSettings = null,
        hasSpecialInput = false,
        requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE,
        inputs = null,
        beforeInputs = null,
        save = null,
        beforeAdvancedSliders = [],
        afterAdvancedSliders = [],
        customWidth = null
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
                    variant={"default"}
                    bold>{LocalizeText('wiredfurni.params.delay', ['seconds'], [GetWiredTimeLocale(actionDelay)])}</Text>
                <InputRange
                    min={0}
                    max={20}
                    value={actionDelay}
                    onChange={event => setActionDelay(event)}/>
            </Column>
        );
    }

    return (
        <WiredBaseView
            wiredType={type}
            requiresFurni={requiresFurni}
            beforeInputs={beforeInputs}
            inputs={inputs}
            save={save}
            hasSpecialInput={hasSpecialInput}
            advancedSettings={advancedSettings}
            extraContent={extraContent}
            beforeAdvancedSliders={beforeAdvancedSliders}
            afterAdvancedSliders={afterAdvancedSliders}
            customWidth={customWidth}
        >
            {props.children}
        </WiredBaseView>
    );
}
