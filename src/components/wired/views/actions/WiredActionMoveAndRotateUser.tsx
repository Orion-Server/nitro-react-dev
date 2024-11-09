import {FC} from 'react';
import {WiredFurniType} from '../../../../api';
import {WiredActionBaseView} from './WiredActionBaseView';
import {useState} from "react";
import {Flex, Text} from "common";
import {InputRange} from "common/InputRange";
import {useEffect} from "react";
import {useWired} from "hooks";

export const WiredActionMoveAndRotateUser: FC<{}> = props => {
    const [moveUser, setMoveUser] = useState<number>(0);
    const [rotateUser, setRotateUser] = useState<number>(0);

    const {intParams = [], setIntParams} = useWired();

    useEffect(() => {
        setMoveUser(intParams[0] || 0);
        setRotateUser(intParams[1] || 0);
    }, [intParams]);

    const save = () => setIntParams([moveUser, rotateUser]);

    return <WiredActionBaseView requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE}
                                hasSpecialInput={false} save={save}
                                advancedSettings={{titles: ['Selecione a fonte do usuário:']}}>
        <Flex column gap={2}>
            <Flex column gap={1}>
                <Text bold variant={'default'}>Mover usuário:</Text>
                <label>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={moveUser === 0} onChange={() => setMoveUser(0)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <Text variant={'default'}>Nenhum movimento</Text>
                    </Flex>
                </label>

                <Flex gap={0} style={{gap: '4px'}}>
                    <label style={{width: '25%'}}>
                        <Flex className={'dynamic-input'} alignItems={'center'}>
                            <input type="radio" checked={moveUser === 1} onChange={() => setMoveUser(1)}/>
                            <div className="checkmark" style={{marginRight: '4px'}}></div>
                            <i className={`icon icon-ne`}/>
                        </Flex>
                    </label>

                    <label style={{width: '25%'}}>
                        <Flex className={'dynamic-input'} alignItems={'center'}>
                            <input type="radio" checked={moveUser === 2} onChange={() => setMoveUser(2)}/>
                            <div className="checkmark" style={{marginRight: '4px'}}></div>
                            <i className={`icon icon-mv-5`}/>
                        </Flex>
                    </label>

                    <label style={{width: '25%'}}>
                        <Flex className={'dynamic-input'} alignItems={'center'}>
                            <input type="radio" checked={moveUser === 3} onChange={() => setMoveUser(3)}/>
                            <div className="checkmark" style={{marginRight: '4px'}}></div>
                            <i className={`icon icon-se`}/>
                        </Flex>
                    </label>

                    <label style={{width: '25%'}}>
                        <Flex className={'dynamic-input'} alignItems={'center'}>
                            <input type="radio" checked={moveUser === 4} onChange={() => setMoveUser(4)}/>
                            <div className="checkmark" style={{marginRight: '4px'}}></div>
                            <i className={`icon icon-mv-6`}/>
                        </Flex>
                    </label>
                </Flex>
            </Flex>

            <Flex gap={0} style={{gap: '4px'}}>
                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={moveUser === 5} onChange={() => setMoveUser(5)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-sw`}/>
                    </Flex>
                </label>

                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={moveUser === 6} onChange={() => setMoveUser(6)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-mv-7`}/>
                    </Flex>
                </label>

                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={moveUser === 7} onChange={() => setMoveUser(7)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-nw`}/>
                    </Flex>
                </label>

                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={moveUser === 8} onChange={() => setMoveUser(8)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-mv-4`}/>
                    </Flex>
                </label>
            </Flex>
        </Flex>

        <hr className={'bg-dark my-0'}/>

        <Flex column gap={2}>
            <Flex column gap={1}>
                <Text bold variant={'default'}>Girar usuário:</Text>
                <label>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={rotateUser === 0} onChange={() => setRotateUser(0)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <Text variant={'default'}>Nenhuma rotação</Text>
                    </Flex>
                </label>

                <Flex gap={0} style={{gap: '4px'}}>
                    <label style={{width: '25%'}}>
                        <Flex className={'dynamic-input'} alignItems={'center'}>
                            <input type="radio" checked={rotateUser === 1} onChange={() => setRotateUser(1)}/>
                            <div className="checkmark" style={{marginRight: '4px'}}></div>
                            <i className={`icon icon-ne`}/>
                        </Flex>
                    </label>

                    <label style={{width: '25%'}}>
                        <Flex className={'dynamic-input'} alignItems={'center'}>
                            <input type="radio" checked={rotateUser === 2} onChange={() => setRotateUser(2)}/>
                            <div className="checkmark" style={{marginRight: '4px'}}></div>
                            <i className={`icon icon-mv-5`}/>
                        </Flex>
                    </label>

                    <label style={{width: '25%'}}>
                        <Flex className={'dynamic-input'} alignItems={'center'}>
                            <input type="radio" checked={rotateUser === 3} onChange={() => setRotateUser(3)}/>
                            <div className="checkmark" style={{marginRight: '4px'}}></div>
                            <i className={`icon icon-se`}/>
                        </Flex>
                    </label>

                    <label style={{width: '25%'}}>
                        <Flex className={'dynamic-input'} alignItems={'center'}>
                            <input type="radio" checked={rotateUser === 4} onChange={() => setRotateUser(4)}/>
                            <div className="checkmark" style={{marginRight: '4px'}}></div>
                            <i className={`icon icon-mv-6`}/>
                        </Flex>
                    </label>
                </Flex>
            </Flex>

            <Flex gap={0} style={{gap: '4px'}}>
                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={rotateUser === 5} onChange={() => setRotateUser(5)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-sw`}/>
                    </Flex>
                </label>

                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={rotateUser === 6} onChange={() => setRotateUser(6)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-mv-7`}/>
                    </Flex>
                </label>

                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={rotateUser === 7} onChange={() => setRotateUser(7)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-nw`}/>
                    </Flex>
                </label>

                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={rotateUser === 8} onChange={() => setRotateUser(8)}/>
                        <div className="checkmark" style={{marginRight: '4px'}}></div>
                        <i className={`icon icon-mv-4`}/>
                    </Flex>
                </label>
            </Flex>

            <Flex gap={0} style={{gap: '1px'}}>
                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={rotateUser === 9} onChange={() => setRotateUser(9)}/>
                        <div className="checkmark" style={{marginRight: '7px'}}></div>
                        <i className={`icon icon-rot-1`}/>
                    </Flex>
                </label>

                <label style={{width: '25%'}}>
                    <Flex className={'dynamic-input'} alignItems={'center'}>
                        <input type="radio" checked={rotateUser === 10} onChange={() => setRotateUser(10)}/>
                        <div className="checkmark" style={{marginRight: '8px'}}></div>
                        <i className={`icon icon-rot-2`}/>
                    </Flex>
                </label>
            </Flex>
        </Flex>
    </WiredActionBaseView>
};
