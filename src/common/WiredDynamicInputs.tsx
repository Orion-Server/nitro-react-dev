import {WiredInput} from "common/UniversalWiredView";
import {FC} from "react";
import {useWired} from "hooks";
import {useEffect} from "react";
import { Flex } from "./Flex";
import {Text} from "common/Text";

export interface WiredDynamicInputsProps {
    inputs: WiredInput[];
}

export const WiredDynamicInputs: FC<WiredDynamicInputsProps> = ({inputs}) => {
    const {trigger, intParams, setIntParams, stringParam, setStringParam} = useWired();

    useEffect(() => {
        if (!trigger) return;

        console.debug('trigger', trigger);

        setIntParams(trigger.intData);
        setStringParam(trigger.stringData);
    }, [trigger]);

    useEffect(() => {
        console.debug('intParams', intParams);
    }, [intParams]);

    useEffect(() => {
        console.debug('stringParam', stringParam);
    }, [stringParam]);

    let alreadyHasStringDataInput = false;

    const setIntParamByPos = (pos: number, value: number) => {
        intParams[pos] = value;
        setIntParams([...intParams]);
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
        switch (input.type) {
            case 'string':
                if (alreadyHasStringDataInput) return null;
                alreadyHasStringDataInput = true;
                return <input key={index} type="text" value={stringParam} placeholder={input.placeholder}
                              onChange={changeInputStringToStringData}/>;
            case 'autocomplete':
                if (alreadyHasStringDataInput) return null;
                alreadyHasStringDataInput = true;
                return <input key={index} type="text" value={stringParam} placeholder={input.placeholder}
                              onChange={changeInputStringToStringData}/>;
            case 'checkbox':
                return (<Flex gap={1} alignItems={'center'}>
                    <input key={index} type="checkbox" checked={!!intParams[input.intParamIndex]}
                                     onChange={changeInputCheckedToIntData(input.intParamIndex)}/>
                    <Text variant={'black'}>{input.label}</Text>
                </Flex>);
            case 'number':
                return <input key={index} type="number" value={intParams[input.intParamIndex]} min={input.min}
                              max={input.max} step={input.step}
                              onChange={changeInputValueToIntData(input.intParamIndex)}/>;
            case 'select':
                return (
                    <select key={index} value={intParams[input.intParamIndex]}
                            onChange={changeInputValueToIntData(input.intParamIndex)}>
                        {input.options.map((option, index) => <option key={index} value={index}><Text variant={'black'}>{option}</Text></option>)}
                    </select>
                );
            case 'radio':
                return (
                    <Flex column gap={1} key={index}>
                        {input.options.map((option, index) => (
                            <label key={index}>
                                <Flex gap={1} alignItems={'center'}>
                                <input type="radio" value={index} checked={intParams[input.intParamIndex] === index}
                                       onChange={changeInputValueToIntData(input.intParamIndex)}/>
                                <Text variant={'black'}>{option}</Text>
                                </Flex>
                            </label>
                        ))}
                    </Flex>
                );
            case 'stack':
                return <Flex column gap={1}>
                    <hr className="m-0 bg-dark"/>
                    {input.label && <Text variant={'black'} bold>{input.label}</Text>}
                    <WiredDynamicInputs inputs={input.inputs}/>
                </Flex>
            default:
                return null;
        }
    });

    return <>{nodes}</>;
}
