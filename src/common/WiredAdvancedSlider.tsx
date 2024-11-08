import { FC, useEffect, useState } from 'react';
import { Base, BaseProps } from './Base';
import { Text } from './Text';
import { Flex } from './Flex';
import { FaCaretLeft, FaCaretRight } from 'react-icons/fa';
import { LocalizeText } from '../api';
import {useWired} from "hooks";
import IconSourceSelect from "components/wired/IconSourceSelect";
import {classNames} from "common/classNames";
import {ReactNode} from "react";

export enum WiredSourceCode {
    ACTIVATION_USER = 0,
    BOT_BY_NAME = 1,
    SELECTOR_USERS = 2,
    SIGNAL_USERS = 3,
    ALL_USERS_IN_ROOM = 4,
    USERS_BY_NAME = 5,

    ACTIVATION_ITEMS = 11,
    CHOSEN_FURNIS = 12,
    SELECTOR_FURNIS = 13,
    SIGNAL_FURNIS = 14,
    ALL_FURNIS_IN_ROOM = 15
}

const wiredSourceLangPrefix = "wiredparams.advanced.source.";

/*
 users: {
    0: "Usar usuário acionador",
    100: "Usar bot especificado pelo nome",
    200: "Usar usuários do seletor",
    201: "Usar usuários do sinal",
    900: "Todos os usuários no quarto",
  },
  furnis: {
    0: "Usar mobi de ativação",
    100: "Usar mobis escolhidos",
    200: "Usar mobis do seletor",
    201: "Usar mobis do sinal",
    900: "Todos os mobis do quarto",
 */

/*
"wiredparams.advanced.source.0": "Usar usuário acionador",
"wiredparams.advanced.source.1": "Usar bot especificado pelo nome",
"wiredparams.advanced.source.2": "Usar usuários do seletor",
"wiredparams.advanced.source.3": "Usar usuários do sinal",
"wiredparams.advanced.source.4": "Todos os usuários no quarto",
"wiredparams.advanced.source.11": "Usar mobi de ativação",
"wiredparams.advanced.source.12": "Usar mobis escolhidos",
"wiredparams.advanced.source.13": "Usar mobis do seletor",
"wiredparams.advanced.source.14": "Usar mobis do sinal",
"wiredparams.advanced.source.15": "Todos os mobis do quarto",
 */

export interface WiredAdvancedSliderProps extends BaseProps<HTMLDivElement>
{
    alwaysShow?: boolean;
    titles: string[];
    beforeAdvancedSliders?: ReactNode[];
}

export const WiredAdvancedSlider: FC<WiredAdvancedSliderProps> = props =>
{
    const { alwaysShow, titles = [], beforeAdvancedSliders, ...rest } = props;
    const [ showOptions, setShowOptions ] = useState<boolean>(alwaysShow);
    const {trigger, advancedData, setAdvancedData, setAdvancedOptions} = useWired();

    useEffect(() => {
        if(!trigger) return;

        setShowOptions(trigger.openAdvancedOptions);
        setAdvancedData((trigger.advancedData.length > 0) ? trigger.advancedData : []);
        setAdvancedOptions((trigger.advancedOptions.length > 0) ? trigger.advancedOptions : []);
    }, []);

    return (
        <Base display={ 'grid' } { ...rest }>
            { !alwaysShow && <Text variant={"default"} className="cursor-pointer" onClick={ event => setShowOptions(!showOptions) } underline center>
                { showOptions ? "Ocultar configurações avançadas" : "Mostrar configurações avançadas" }
            </Text> }
            <Flex column gap={0} className={classNames('nitro-wired-advanced-options', !showOptions && 'closed')}>
                {showOptions && <hr className="bg-dark my-0 mb-1"/>}

                {showOptions && beforeAdvancedSliders}

                {showOptions && advancedData && advancedData.map((title, index) =>
                    <div key={index}>
                        <Flex column gap={1}>
                            <Text variant={"default"} bold>{titles[index] || `Source ${index}:`}</Text>
                            <IconSourceSelect nthSelectorForThisSource={index}/>
                        </Flex>

                        {index !== advancedData.length-1 && <hr className="bg-dark my-1"/>}
                    </div>
                )}

                {showOptions && <hr className="bg-dark my-0 mt-1"/>}
            </Flex>
        </Base>
    );
};
