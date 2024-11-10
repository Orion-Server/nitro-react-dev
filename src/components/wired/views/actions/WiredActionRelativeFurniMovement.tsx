import {FC} from 'react';
import {WiredFurniType} from '../../../../api';
import {WiredActionBaseView} from './WiredActionBaseView';
import {useState} from "react";
import {Flex, Text} from "common";
import {InputRange} from "common/InputRange";
import {useEffect} from "react";
import {useWired} from "hooks";

export const WiredActionRelativeFurniMovement: FC<{}> = props => {
    const [axisX, setAxisX] = useState<number>(0);
    const [axisXAmount, setAxisXAmount] = useState<number>(0);
    const [axisY, setAxisY] = useState<number>(0);
    const [axisYAmount, setAxisYAmount] = useState<number>(0);

    const {setIntParams, trigger = null} = useWired();

    useEffect(() => {
        setAxisX((trigger.intData.length > 0) ? trigger.intData[0] : 0);
        setAxisXAmount((trigger.intData.length > 1) ? trigger.intData[1] : 0);
        setAxisY((trigger.intData.length > 2) ? trigger.intData[2] : 0);
        setAxisYAmount((trigger.intData.length > 3) ? trigger.intData[3] : 0);
    }, [ trigger ]);

    const save = () => setIntParams([axisX, axisXAmount, axisY, axisYAmount]);

    return <WiredActionBaseView requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_BY_TYPE_OR_FROM_CONTEXT}
                                hasSpecialInput={false} save={save}
                                advancedSettings={{titles: ['Selecione a fonte do mobi:']}}>
        <Flex column gap={2}>
            <Flex column gap={1}>
                <Text bold variant={'default'}>Eixo X:</Text>
                <Flex gap={0} style={{gap: '4px'}}>
                    <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'}>
                        <input type="radio" checked={axisX === 0} onChange={() => setAxisX(0)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-se`}/>
                    </Flex>
                        </label>

                    <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'}>
                        <input type="radio" checked={axisX === 1} onChange={() => setAxisX(1)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-nw`}/>
                    </Flex>
                        </label>
                </Flex>
            </Flex>
            <Text bold variant={'default'}>Mover {axisXAmount} quadrados na direção</Text>
            <InputRange min={0} max={20} value={axisXAmount} onChange={(v) => setAxisXAmount(v)}/>

            <hr className={'bg-dark my-0'}/>

            <Flex column gap={1}>
                <Text bold variant={'default'}>Eixo Y:</Text>
                <Flex gap={0} style={{gap: '4px'}}>
                    <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'}>
                        <input type="radio" checked={axisY === 0} onChange={() => setAxisY(0)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-sw`}/>
                    </Flex>
                        </label>

                    <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'}>
                        <input type="radio" checked={axisY === 1} onChange={() => setAxisY(1)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-ne`}/>
                    </Flex>
                        </label>
                </Flex>
            </Flex>
            <Text bold variant={'default'}>Mover {axisYAmount} quadrados na direção</Text>
            <InputRange min={0} max={20} value={axisYAmount} onChange={(v) => setAxisYAmount(v)}/>
        </Flex>
    </WiredActionBaseView>
};
