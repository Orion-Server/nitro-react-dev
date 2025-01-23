import { FC } from 'react';
import { LocalizeText } from '../../../../api';
import { Button, Column, Flex, NitroCardContentView, NitroCardHeaderView, NitroCardView, Text } from '../../../../common';
import { useFurnitureAreaHideWidget } from '../../../../hooks';

export const FurnitureAreaHideView: FC<{}> = props =>
{
    const { objectId = -1, isOn, hideItems, inverted, walkable, onClose = null, onInteract = null, onSelectionButtonClicked, selectionButtonDisabled, onClearButtonClicked, onCheckboxOptionChanged, width } = useFurnitureAreaHideWidget();

    if(objectId === -1) return null;

    return (
        <NitroCardView theme="primary" className="nitro-room-widget-area-hide" style={ { maxWidth: '300px', width: '300px' }}>
            <NitroCardHeaderView headerText={ LocalizeText('widget.areahide.title') } onCloseClick={ onClose } />
            <NitroCardContentView overflow="hidden" justifyContent="between">
                <Column gap={ 2 }>
                    <Column gap={ 1 }>
                        <Text bold>{ LocalizeText('wiredfurni.params.area_selection') }</Text>
                        <Text small>{ LocalizeText('wiredfurni.params.area_selection.info') }</Text>
                    </Column>
                    <Flex gap={ 1 }>
                        <Button disabled={ selectionButtonDisabled || isOn } fullWidth variant="primary" onClick={ event => onSelectionButtonClicked() }>
                            { LocalizeText('wiredfurni.params.area_selection.select') }
                        </Button>
                        <Button disabled={ isOn } fullWidth variant="danger" onClick={ event => onClearButtonClicked() }>
                            { LocalizeText('wiredfurni.params.area_selection.clear') }
                        </Button>
                    </Flex>
                </Column>
                <Column gap={ 1 } classNames={[isOn ? "opacity-75" : ""]}>
                    <Text bold>{ LocalizeText('widget.areahide.options') }</Text>
                    <Flex gap={ 1 }>
                        <input disabled={ isOn } className="form-check-input" type="checkbox" id="setHideItems" checked={ hideItems } onChange={ event => onCheckboxOptionChanged('hideItems', event.target.checked) } />
                        <Column gap={ 1 }>
                            <Text underline>{ LocalizeText('widget.areahide.options.hideitems') }</Text>
                            <Text small>{ LocalizeText('widget.areahide.options.hideitems.info') }</Text>
                        </Column>
                    </Flex>
                    <Flex gap={ 1 }>
                        <input disabled={ isOn } className="form-check-input" type="checkbox" id="setWalkable" checked={ walkable } onChange={ event => onCheckboxOptionChanged('walkable', event.target.checked) } />
                        <Column gap={ 1 }>
                            <Text underline>{ LocalizeText('widget.areahide.options.walkable') }</Text>
                            <Text small>{ LocalizeText('widget.areahide.options.walkable.info') }</Text>
                        </Column>
                    </Flex>
                    <Flex gap={ 1 }>
                        <input disabled={ isOn } className="form-check-input" type="checkbox" id="setInverted" checked={ inverted } onChange={ event => onCheckboxOptionChanged('inverted', event.target.checked) } />
                        <Column gap={ 1 }>
                            <Text underline>{ LocalizeText('widget.areahide.options.invert') }</Text>
                            <Text small>{ LocalizeText('widget.areahide.options.invert.info') }</Text>
                        </Column>
                    </Flex>
                </Column>
                <Button disabled={ width <= 0 } onClick={ event => onInteract() } fullWidth variant={ isOn ? "danger" : "success" }>
                    { LocalizeText(isOn ? 'widget.dimmer.button.off' : 'widget.dimmer.button.on') }
                </Button>
            </NitroCardContentView>
        </NitroCardView>
    );
};
