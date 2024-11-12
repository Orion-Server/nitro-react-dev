import { FC, useEffect, useState } from 'react';
import { Base, BaseProps } from './Base';
import { Text } from './Text';
import { Flex } from './Flex';
import {useWired} from "hooks";
import IconSourceSelect from "components/wired/IconSourceSelect";
import {classNames} from "common/classNames";
import {ReactNode} from "react";

export interface WiredAdvancedSliderProps extends BaseProps<HTMLDivElement>
{
    alwaysShow?: boolean;
    titles: string[];
    beforeAdvancedSliders?: ReactNode[];
    afterAdvancedSliders?: ReactNode[];
}

export const WiredAdvancedSlider: FC<WiredAdvancedSliderProps> = props =>
{
    const { alwaysShow, titles = [], beforeAdvancedSliders, afterAdvancedSliders, ...rest } = props;
    const [ showOptions, setShowOptions ] = useState<boolean>(alwaysShow);
    const {trigger, advancedData, setAdvancedData, setAdvancedOptions} = useWired();

    useEffect(() => {
        if(!trigger) return;

        setShowOptions(alwaysShow || trigger.openAdvancedOptions);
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

                {showOptions && afterAdvancedSliders}

                {showOptions && <hr className="bg-dark my-0 mt-1"/>}
            </Flex>
        </Base>
    );
};
