import { FC, useEffect, useState } from 'react';
import { Base, BaseProps } from './Base';
import { Text } from './Text';
import { Flex } from './Flex';
import { FaCaretLeft, FaCaretRight } from 'react-icons/fa';
import { LocalizeText } from '../api';

export enum WiredAdvancedSliderOptions {
    USE_CHOSEN_FURNIS = "wiredparams.advanced.use_chosen_furnis",
    USE_SELECTOR_FURNIS = "wiredparams.advanced.use_selector_furnis",
    USE_SIGNAL_FURNIS = "wiredparams.advanced.use_signal_furnis",
    USE_ACTIVATION_ITEMS = "wiredparams.advanced.use_activation_items",
    USE_ALL_FURNIS_IN_ROOM = "wiredparams.advanced.use_all_furnis_in_room",

    USE_SPECIFIED_BOT_BY_NAME = "wiredparams.advanced.use_specified_bot_by_name",
    USE_ACTIVATION_USER = "wiredparams.advanced.use_activation_user",
    USE_SELECTOR_USERS = "wiredparams.advanced.use_selector_users",
    USE_SIGNAL_USERS = "wiredparams.advanced.use_signal_users",
    USE_ALL_USERS_IN_ROOM = "wiredparams.advanced.use_all_users_in_room"
}

export interface WiredAdvancedSliderProps extends BaseProps<HTMLDivElement>
{
    titles?: string[];
    options?: Array<WiredAdvancedSliderOptions[]>;
    values?: number[];
    alwaysShow?: boolean;
    onSelectedOptionsChanged?: (values: number[]) => void;
}

export const WiredAdvancedSlider: FC<WiredAdvancedSliderProps> = props =>
{
    const [ showOptions, setShowOptions ] = useState<boolean>(false);
    const [ selected, setSelected ] = useState<{key: number, value: number}[]>([]);
    const { titles, options, values = [], alwaysShow, onSelectedOptionsChanged = null, ...rest } = props;

    const handleClick = (type: 'increment' | 'decrement', index: number) =>
    {
        const selectedOptions = selected.map((option, key) =>
        {
            if(key === index)
            {
                let value = option.value;

                if(type === 'increment')
                {
                    value++;
                    if(value >= options[index].length) value = 0;
                }
                else
                {
                    value--;
                    if(value < 0) value = options[index].length - 1;
                }

                return {
                    key: option.key,
                    value
                };
            }

            return option;
        });

        setSelected(selectedOptions);

        if(onSelectedOptionsChanged)
        {
            onSelectedOptionsChanged(selectedOptions.map(option => option.value));
        }
    }

    useEffect(() => {
        if(alwaysShow) setShowOptions(true);

        if(!titles || titles.length <= 0) return;

        const selectedOptions = titles.map((_, index) => {
            return {
                key: index,
                value: values[index] || 0
            };
        });

        setSelected(selectedOptions);
    }, [ values ]);

    return (
        <Base display={ 'grid' } { ...rest }>
            { !alwaysShow && <Text className="cursor-pointer" onClick={ event => setShowOptions(!showOptions) } underline center>
                { showOptions ? "Ocultar configurações avançadas" : "Mostrar configurações avançadas" }
            </Text> }
            <Flex column gap={ 2 }>
                { showOptions && titles && titles.map((title, index) =>
                    <div key={ index }>
                        <hr className="bg-dark my-2" />

                        <Flex column gap={ 2 }>
                            <Text bold>{ title }</Text>
                            <Flex className="px-1" alignItems="center" justifyContent="between" gap={ 1 }>
                                <button onClick={ event => handleClick('decrement', index) } className="p-1 rounded border-0 bg-primary text-white">
                                    <FaCaretLeft size={14} />
                                </button>
                                <span className="text-dark">{ LocalizeText(options[index][selected[index].value]) }</span>
                                <button onClick={ event => handleClick('increment', index) } className="p-1 rounded border-0 bg-primary text-white">
                                    <FaCaretRight size={14} />
                                </button>
                            </Flex>
                        </Flex>
                    </div>
                ) }
            </Flex>
        </Base>
    );
};
