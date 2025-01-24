import { FC, useEffect, useState } from "react";
import { LocalizeText, WiredSelectorLayoutCode } from '../../../../../api';
import { Button, Column, Flex, Text } from '../../../../../common';
import { AreaHideMode, useFurnitureAreaHideWidget, useWired } from '../../../../../hooks';
import { SelectorDefinition } from '@orion/nitro-renderer';

export const WiredSelectorAreaWidget: FC<{}> = props => {
    const { setStringParam, trigger } = useWired();

    if(!(trigger instanceof SelectorDefinition) || (trigger.type != WiredSelectorLayoutCode.FURNI_IN_AREA && trigger.type != WiredSelectorLayoutCode.USERS_IN_AREA)) return null;

    const {
        isOn,
        onSelectionButtonClicked,
        selectionButtonDisabled,
        onClearButtonClicked,
        width,
        length,
        rootX,
        rootY,
        onWiredOpen
    } = useFurnitureAreaHideWidget(AreaHideMode.WIRED_SELECTOR);

    const onClearButtonClickedInternal = () => {
        onClearButtonClicked();
        setStringParam('');
    }

    useEffect(() => {
        if(selectionButtonDisabled) return;

        setStringParam(`${width},${length},${rootX},${rootY}`);
    }, [selectionButtonDisabled])

    useEffect(() => {
        if(trigger.stringData === null || !trigger.stringData.length) return;

        const [
            width,
            length,
            rootX,
            rootY
        ] = trigger.stringData.split(',');

        onWiredOpen(Number(rootX), Number(rootY), Number(width), Number(length));
    }, [trigger])

    return (
        <>
            <Column gap={ 2 }>
                <Column gap={ 1 }>
                    <Text variant={"default"} bold>{ LocalizeText('wiredfurni.params.area_selection') }</Text>
                    <Text variant={"default"}>{ LocalizeText('wiredfurni.params.area_selection.info') }</Text>
                </Column>
                <Flex gap={ 1 }>
                    <Button disabled={ selectionButtonDisabled || isOn } fullWidth variant="default" onClick={ event => onSelectionButtonClicked() }>
                        { LocalizeText('wiredfurni.params.area_selection.select') }
                    </Button>
                    <Button disabled={ isOn } fullWidth variant="ghost" onClick={ event => onClearButtonClickedInternal() }>
                        { LocalizeText('wiredfurni.params.area_selection.clear') }
                    </Button>
                </Flex>
            </Column>
        </>
    );
}
