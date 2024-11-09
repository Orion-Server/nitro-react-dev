import {FC} from 'react';
import {WiredFurniType} from '../../../../api';
import {WiredActionBaseView} from './WiredActionBaseView';
import {useWired} from "hooks";
import {useState} from "react";
import {useEffect} from "react";
import {Flex} from "common";
import {Text} from "common";

export const WiredActionSendSignal: FC<{}> = props => {
    const {intParams, setIntParams} = useWired();

    const setIntParamPerIndex = (index: number, value: boolean) => {
        intParams[index] = Number(value);
        setIntParams([...intParams]);
    }

    const afterAdvanced = [<Flex column gap={2}>
        <hr className="m-0 mt-1 bg-dark"/>
        <Text variant={'default'} bold>Opções de sinal:</Text>

        <label className={'cursor-pointer'}>
            <Flex gap={1} alignItems={'center'} className={'dynamic-input'}>
                <input type="checkbox" checked={!!intParams[0]}
                       onChange={(e) => setIntParamPerIndex(0, e.target.checked)}/>
                <div className={'checkmark'}/>
                <Text medium variant={'default'}>Enviar sinal para cada mobi</Text>
            </Flex>
        </label>

        <label className={'cursor-pointer'}>
            <Flex gap={1} alignItems={'center'} className={'dynamic-input'}>
                <input type="checkbox" checked={!!intParams[1]}
                       onChange={(e) => setIntParamPerIndex(1, e.target.checked)}/>
                <div className={'checkmark'}/>
                <Text medium variant={'default'}>Enviar sinal para cada usuário</Text>
            </Flex>
        </label>
    </Flex>];

    return <WiredActionBaseView requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE}
                                hasSpecialInput={false} save={null} advancedSettings={{
        titles: ['Antenas:', 'Mobis para enviar:', 'Usuários para enviar:']
    }} afterAdvancedSliders={afterAdvanced}/>;
};
