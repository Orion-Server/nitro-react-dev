import {WiredInput} from "common/UniversalWiredView";
import {FC} from "react";
import {useWired} from "hooks";
import {useEffect} from "react";
import {Flex} from "./Flex";
import {Text} from "common/Text";
import {InputRange} from "common/InputRange";
import {GetWiredTimeLocale} from "api";
import {InverseGetWiredTimeLocale} from "api";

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
        for (let i = 0; i < pos; i++) {
            if (intParams[i] === undefined) {
                intParams[i] = 0;
            }
        }

        intParams[pos] = value;

        setIntParams([...intParams]);
    }

    const changeInputStringToStringData = (event: React.ChangeEvent<HTMLInputElement>) => {
        setStringParam(event.target.value);
    }

    const changeInputTextToStringData = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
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
                return <Flex column gap={1} key={index}>
                    {input.label && <>
                        <hr className="m-0 bg-dark"/>
                        <Text variant={'default'} bold>{input.label}</Text>
                    </>}
                    <input key={index} type="text" className={'form-control'} value={stringParam}
                           placeholder={input.placeholder}
                           maxLength={input.maxLength}
                           onChange={changeInputStringToStringData}/>
                </Flex>;
                case 'text':
                if (alreadyHasStringDataInput) return null;
                alreadyHasStringDataInput = true;
                return <Flex column gap={1} key={index}>
                    {input.label && <>
                        <hr className="m-0 bg-dark"/>
                        <Text variant={'default'} bold>{input.label}</Text>
                    </>}
                    <textarea key={index} className={'form-control'} value={stringParam}
                              placeholder={input.placeholder}
                              onChange={changeInputTextToStringData}/>
                </Flex>;
            case 'autocomplete':
                if (alreadyHasStringDataInput) return null;
                alreadyHasStringDataInput = true;
                return <input key={index} type="text" className={'form-control'} value={stringParam}
                              placeholder={input.placeholder}
                              onChange={changeInputStringToStringData}/>;
            case 'checkbox':
                return (
                    <label key={index} className={'cursor-pointer'}>
                        <Flex gap={2} alignItems={'center'} className={"dynamic-input"}>
                            <input key={index} type="checkbox" checked={!!intParams[input.intParamIndex]}
                                   onChange={changeInputCheckedToIntData(input.intParamIndex)}/>
                            <div className={'checkmark'} />
                            <Text medium variant={'default'} style={{ maxWidth: "190px" }}>{input.label}</Text>
                        </Flex>
                    </label>
                );
            case 'number':
                return <Flex column gap={1} key={index}>
                    {input.label && <>
                        <hr className="m-0 bg-dark"/>
                        <Text variant={'default'} bold>{input.label}</Text>
                    </>}
                    <input key={index} type="number" className={'form-control'}
                           value={intParams[input.intParamIndex]} min={input.min}
                           max={input.max} step={input.step}
                           onChange={changeInputValueToIntData(input.intParamIndex)}/>
                </Flex>;
            case 'select':
                return (
                    <select className={'form-control'} key={index} value={intParams[input.intParamIndex]}
                            onChange={changeInputValueToIntData(input.intParamIndex)}>
                        {input.options.map((option, index) => <option key={index} value={index}>
                            <Text
                                variant={'default'}>{option}</Text></option>)}
                    </select>
                );
            case 'radio':
                return (
                    <Flex column gap={2} key={index}>
                        {input.label && <>
                            <hr className="m-0 bg-dark"/>
                            <Text variant={'default'} bold>{input.label}</Text>
                        </>}
                        {input.options.map((option, index) => (
                            <label key={index} className={'cursor-pointer'}>
                                <Flex gap={1} alignItems={'center'} className={'dynamic-input'}>
                                    <input type="radio" value={index} checked={intParams[input.intParamIndex] === index}
                                           onChange={changeInputValueToIntData(input.intParamIndex)}/>
                                    <div className={'checkmark'}/>
                                    <Text medium variant={'default'}>{option}</Text>
                                </Flex>
                            </label>
                        ))}
                    </Flex>
                );
            case 'stack':
                return <Flex column gap={1} key={index}>
                    <hr className="m-0 bg-dark"/>
                    {input.label && <Text variant={'default'} bold>{input.label}</Text>}
                    <WiredDynamicInputs inputs={input.inputs}/>
                </Flex>
            case 'slider':
                return <Flex column gap={1} key={index}>
                    <hr className="m-0 bg-dark"/>
                    {input.label && (
                        <Flex gap={2} justifyContent={'between'} alignItems={'center'}>
                            <Text variant={'default'} bold>{input.label}</Text>
                            {input.showInput && <input type="number" className={'form-control'}
                                                       value={input.transformTimeView ? GetWiredTimeLocale(input.saveAsStringData? Number(stringParam ?? input.min) : intParams[input.intParamIndex] ?? input.min) : input.saveAsStringData? Number(stringParam ?? input.min) : intParams[input.intParamIndex] ?? input.min}
                                                       min={input.min}
                                                       max={input.max}
                                                       step={input.step}
                                                       onChange={event => {
                                                           const callable = input.saveAsStringData ? (_, v: number) => setStringParam(String(v)) : setIntParamByPos;
                                                           callable(input.intParamIndex, input.transformTimeView ? InverseGetWiredTimeLocale(event.target.value) : Number(event.target.value))
                                                       }}
                                                       style={{width: '50px'}}/>}
                        </Flex>)}
                    <InputRange
                        min={input.min}
                        max={input.max}
                        step={input.step}
                        value={input.saveAsStringData? Number(stringParam ?? input.min) : intParams[input.intParamIndex] ?? input.min}
                        onChange={value => {
                            const callable = input.saveAsStringData ? (_, v: number) => setStringParam(String(v)) : setIntParamByPos;
                            callable(input.intParamIndex, value);
                        }}/>
                </Flex>
            default:
                return null;
        }
    });

    return <>{nodes}</>;
}
