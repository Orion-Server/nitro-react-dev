import {GetSessionDataManager} from '@orion/nitro-renderer';
import {FC, PropsWithChildren, ReactNode, useEffect, useState} from 'react';
import {LocalizeText, WiredFurniType, WiredSelectionVisualizer} from '../../../api';
import {Button, Column, Flex, NitroCardContentView, NitroCardHeaderView, NitroCardView, Text} from '../../../common';
import {AreaHideMode, useFurnitureAreaHideWidget, useWired} from '../../../hooks';
import {WiredFurniSelectorView} from './WiredFurniSelectorView';
import {WiredType} from "common/UniversalWiredView";
import {WiredAdvancedSlider} from "../../../common";
import {WiredAdvancedSliderProps} from "../../../common";
import {WiredInput} from "common/UniversalWiredView";
import {WiredDynamicInputs} from "common/WiredDynamicInputs";

export interface WiredBaseViewProps {
    wiredType: WiredType | string;
    requiresFurni: number;
    hasSpecialInput: boolean;
    beforeInputs: ReactNode;
    inputs?: [] | WiredInput[],
    advancedSettings?: WiredAdvancedSliderProps,
    extraContent?: ReactNode;
    save: () => void;
    validate?: () => boolean;
    beforeAdvancedSliders?: ReactNode[];
    afterAdvancedSliders?: ReactNode[];
    customWidth?: number;
}

export const WiredBaseView: FC<PropsWithChildren<WiredBaseViewProps>> = props => {
    const {
        wiredType = '',
        requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE,
        save = null,
        validate = null,
        beforeInputs = null,
        children = null,
        hasSpecialInput = false,
        advancedSettings = null,
        extraContent = null,
        inputs = null,
        beforeAdvancedSliders = [],
        afterAdvancedSliders = [],
        customWidth = 0
    } = props;
    const [wiredName, setWiredName] = useState<string>(null);
    const [wiredDescription, setWiredDescription] = useState<string>(null);
    const [needsSave, setNeedsSave] = useState<boolean>(false);
    const {
        trigger = null,
        setTrigger = null,
        setIntParams = null,
        setStringParam = null,
        setFurniIds = null,
        setAllowsFurni = null,
        saveWired = null
    } = useWired();
    const { onClose: onCloseCallback = null } = useFurnitureAreaHideWidget();

    const onClose = () => {
        setTrigger(null);
        onCloseCallback()
    }

    const onSave = () => {
        if (validate && !validate()) return;

        if (save) save();

        setNeedsSave(true);
    };

    useEffect(() => {
        if (!needsSave) return;

        saveWired();

        onCloseCallback()
        setNeedsSave(false);
    }, [needsSave, saveWired]);

    useEffect(() => {
        if (!trigger) return;

        const spriteId = (trigger.spriteId || -1);
        const furniData = GetSessionDataManager().getFloorItemData(spriteId);

        if (!furniData) {
            setWiredName(('NAME: ' + spriteId));
            setWiredDescription(('NAME: ' + spriteId));
        } else {
            setWiredName(furniData.name);
            setWiredDescription(furniData.description);
        }

        if (hasSpecialInput) {
            setIntParams(trigger.intData);
            setStringParam(trigger.stringData);
        }

        if (requiresFurni > WiredFurniType.STUFF_SELECTION_OPTION_NONE) {
            setFurniIds(prevValue => {
                if (prevValue && prevValue.length) WiredSelectionVisualizer.clearSelectionShaderFromFurni(prevValue);

                if (trigger.selectedItems && trigger.selectedItems.length) {
                    WiredSelectionVisualizer.applySelectionShaderToFurni(trigger.selectedItems);

                    return trigger.selectedItems;
                }

                return [];
            });
        }

        setAllowsFurni(requiresFurni);
    }, [trigger, hasSpecialInput, requiresFurni, setIntParams, setStringParam, setFurniIds, setAllowsFurni]);

    const hasExtraContent = !!extraContent && !(extraContent instanceof Array && !extraContent.length);

    return (
        <NitroCardView uniqueKey="nitro-wired" className="nitro-wired" theme="wired" style={
            customWidth > 0 ? {width: `${customWidth}px`} : undefined
        }>
            <NitroCardHeaderView headerText={LocalizeText('wiredfurni.title')} onCloseClick={onClose}/>
            <NitroCardContentView gap={0}>
                <Column gap={1} style={{paddingLeft: '6px', paddingRight: '6px'}}>
                    <Column gap={1}>
                        <Flex alignItems="center" gap={2}>
                            <i className={`icon icon-wired-${wiredType}`}/>
                            <Text variant={"default"} bold className={'wired-name'}>{wiredName}</Text>
                        </Flex>
                        <Text medium variant={"default"}>{wiredDescription}</Text>
                    </Column>
                    {!!beforeInputs && <hr className="my-1 bg-dark 1"/>}
                    {beforeInputs}
                    {inputs && <WiredDynamicInputs inputs={inputs}/>}
                    {!!children && <hr className="my-1 bg-dark 1"/>}
                    {children}
                    {(requiresFurni > WiredFurniType.STUFF_SELECTION_OPTION_NONE) &&
                        <>
                            <WiredFurniSelectorView/>
                        </>}
                    {hasExtraContent && <>
                        <hr className="my-1 bg-dark 2"/>
                        {extraContent}</>}
                </Column>
                {advancedSettings && <div className="mt-2"><WiredAdvancedSlider
                    beforeAdvancedSliders={beforeAdvancedSliders} afterAdvancedSliders={afterAdvancedSliders} {...advancedSettings}/></div>}
                {!advancedSettings && <hr className="my-1 bg-dark 4"/>}
                <Flex justifyContent={'evenly'} alignItems="center" gap={1}>
                    <Button variant="ghost" className={'notification-buttons'}
                            onClick={onSave}>{LocalizeText('wiredfurni.ready')}</Button>
                    <Button variant="ghost" className={'notification-buttons'}
                            onClick={onClose}>{LocalizeText('cancel')}</Button>
                </Flex>
            </NitroCardContentView>
        </NitroCardView>
    );
};
