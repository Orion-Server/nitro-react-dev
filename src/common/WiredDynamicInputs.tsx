import {WiredInput} from "common/UniversalWiredView";
import { FC } from "react";
import {useWired} from "hooks";

export interface WiredDynamicInputsProps {
    inputs: WiredInput[];
}

export const WiredDynamicInputs: FC<WiredDynamicInputsProps> = ({ inputs }) => {
    const {intParams, setIntParams, stringParam, setStringParam} = useWired();

    let currentIntDataPos = 0;
    let alreadyHasStringDataInput = false;

    const getIntParamByPos = (pos: number) => {
        return intParams[pos];
    }

    const getBoolParamByPos = (pos: number) => {
        return intParams[pos] === 1;
    }

    const setIntParamByPos = (pos: number, value: number) => {
        setIntParams(prevIntParams => {
            prevIntParams[pos] = value;
            return prevIntParams;
        });
    }

    const changeInputStringToStringData = (event: React.ChangeEvent<HTMLInputElement>) => {
        setStringParam(event.target.value);
    }

    const changeInputValueToIntData = (pos: number) => {
        return (event: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
            const value = Number(event.target.value);

            setIntParamByPos(pos, value);
        };
    }

    const changeInputCheckedToIntData = (pos: number) => {
        return (event: React.ChangeEvent<HTMLInputElement>) => {
            setIntParamByPos(pos, event.target.checked ? 1 : 0);
        };
    }

    const nodes = inputs.map((input, index) => {
        let pos: number;

        switch (input.type) {
            case 'string':
                if (alreadyHasStringDataInput) return null;
                alreadyHasStringDataInput = true;
                return <input key={index} type="text" value={stringParam} placeholder={input.placeholder} onChange={changeInputStringToStringData} />;
            case 'autocomplete':
                if (alreadyHasStringDataInput) return null;
                alreadyHasStringDataInput = true;
                return <input key={index} type="text" value={stringParam} placeholder={input.placeholder} onChange={changeInputStringToStringData} />;
            case 'checkbox':
                pos = currentIntDataPos++;
                return <input key={index} type="checkbox" checked={getBoolParamByPos(pos)} onChange={changeInputCheckedToIntData(pos)} />;
            case 'number':
                pos = currentIntDataPos++;
                return <input key={index} type="number" value={getIntParamByPos(pos)} min={input.min} max={input.max} step={input.step} onChange={changeInputValueToIntData(pos)} />;
            case 'select':
                pos = currentIntDataPos++;
                return (
                    <select key={index} value={getIntParamByPos(pos)} onChange={changeInputValueToIntData(pos)}>
                        {input.options.map((option, index) => <option key={index} value={index}>{option}</option>)}
                    </select>
                );
            case 'radio':
                pos = currentIntDataPos++;
                return (
                    <div key={index}>
                        {input.options.map((option, index) => (
                            <label key={index}>
                                <input type="radio" value={index} checked={getIntParamByPos(pos) === index} onChange={changeInputValueToIntData(pos)} />
                                {option}
                            </label>
                        ))}
                    </div>
                );
            case 'label':
                return <label key={index}>{input.label}</label>;
            default:
                return null;
        }
    });

    return <>{nodes}</>;
}
