import { FC, useEffect, useState } from 'react';
import { GetWiredTimeLocale, LocalizeText, WiredFurniType } from '../../../../api';
import { useWired } from '../../../../hooks';
import { WiredConditionBaseView } from './WiredConditionBaseView';
import {Flex} from "common";

const iconsMap = {
    0: 'ne',
    1: 'mv-5',
    2: 'se',
    3: 'mv-6',
    4: 'sw',
    5: 'mv-7',
    6: 'nw',
    7: 'mv-4'
}

export const WiredConditionActorDirection: FC<{negative?: boolean}> = props =>
{
    const { intParams, setIntParams, trigger} = useWired();
    const [ selectedDirections, setSelectedDirections ] = useState<number[]>([]);

    useEffect(() => {
        setSelectedDirections(trigger.intData);
    }, [trigger])

    const setIntParamByPos = (index: number, value: boolean) => {
        const newParams = [...selectedDirections];

        newParams[index] = value? 1 : 0;

        for(let i = 0; i < 8; i++) {
            if(Number.isInteger(newParams[i])) continue;

            newParams[i] = intParams[i] ?? 0;
        }

        setIntParams(newParams);

        const newSelectedDirections = [...selectedDirections];

        newSelectedDirections[index] = value? 1 : 0;

        setSelectedDirections(newSelectedDirections);
    }

    const ArrowCheckbox = ({index}: {index: number}) => {
        return (
            <label style={{width: '25%'}}>
                <Flex className={'dynamic-input'} alignItems={'center'} justifyContent={'between'} style={{paddingRight: '12px'}}>
                    <input type="checkbox" checked={!!selectedDirections[index] || !!intParams[index]} onChange={(e) => setIntParamByPos(index, e.target.checked)}/>
                    <div className="checkmark"></div>
                    <i className={`icon icon-${iconsMap[index]}`}/>
                </Flex>
            </label>
        )
    }

    return (
        <WiredConditionBaseView requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE} advancedSettings={{titles: ['Selecione a fonte do usuário:']}}>
            <Flex column gap={2} fullWidth>
                <Flex gap={0} justifyContent={'between'}>
                    <ArrowCheckbox index={0} />
                    <ArrowCheckbox index={1} />
                    <ArrowCheckbox index={2} />
                    <ArrowCheckbox index={3} />
                </Flex>
                <Flex gap={0} justifyContent={'between'}>
                    <ArrowCheckbox index={4} />
                    <ArrowCheckbox index={5} />
                    <ArrowCheckbox index={6} />
                    <ArrowCheckbox index={7} />
                </Flex>
            </Flex>
        </WiredConditionBaseView>
    );
};
