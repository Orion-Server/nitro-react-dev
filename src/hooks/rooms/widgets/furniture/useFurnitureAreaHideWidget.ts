import { AreaHideUpdateMessageComposer, GetRoomEngine, RoomEngineTriggerWidgetEvent, RoomObjectVariable, ToggleAreaHideMessageComposer } from '@orion/nitro-renderer';
import { useEffect, useState } from 'react';
import { CanManipulateFurniture, SendMessageComposer } from '../../../../api';
import { useNitroEvent } from '../../../events';
import { useRoom } from '../../useRoom';

export enum AreaHideMode {
    DEFAULT,
    WIRED_SELECTOR
}

const useFurnitureAreaHideWidgetState = (mode: AreaHideMode = AreaHideMode.DEFAULT) =>
{
    const [ objectId, setObjectId ] = useState<number>(-1);
    const [ category, setCategory ] = useState<number>(-1);
    const [ isOn, setIsOn ] = useState<boolean>(false);
    const [ rootX, setRootX ] = useState<number>(0);
    const [ rootY, setRootY ] = useState<number>(0);
    const [ width, setWidth ] = useState<number>(0);
    const [ length, setLength ] = useState<number>(0);
    const [ walkable, setWalkable ] = useState<boolean>(false);
    const [ selectionButtonDisabled, setSelectionButtonDisabled ] = useState<boolean>(false);
    const [ hideItems, setHideItems ] = useState<boolean>(false);
    const [ inverted, setInverted ] = useState<boolean>(false);
    const { roomSession = null } = useRoom();

    const onClose = () =>
    {
        setObjectId(-1);
        setCategory(-1);
        setIsOn(false);
        setRootX(0);
        setRootY(0);
        setWidth(0);
        setLength(0);
        setHideItems(false);
        setWalkable(false);
        setInverted(false);
        setSelectionButtonDisabled(false);

        GetRoomEngine().areaSelectionManager.deactivate();
    };

    const onInteract = () => {
        setIsOn(!isOn);

        SendMessageComposer(new ToggleAreaHideMessageComposer(objectId));
    }

    const onSelectionButtonClicked = () => {
        GetRoomEngine().areaSelectionManager.startSelecting()
        setSelectionButtonDisabled(true);
    }

    const onClearButtonClicked = () => {
        GetRoomEngine().areaSelectionManager.clearHighlight()
        setSelectionButtonDisabled(false);
    }

    const onCheckboxOptionChanged = (state: string, value: boolean) => {
        if(objectId === -1 || isOn) return;

        switch(state) {
            case 'hideItems':
                setHideItems(value);
                break;
            case 'walkable':
                setWalkable(value);
                break;
            case 'inverted':
                setInverted(value);
                break;
        }

        const getCorrectValue = (targetState: string, defaultValue: boolean): number => targetState === state ? (value ? 1 : 0) : (defaultValue ? 1 : 0);

        SendMessageComposer(new AreaHideUpdateMessageComposer(
            objectId, rootX, rootY, width, length, getCorrectValue('hideItems', hideItems), getCorrectValue('walkable', walkable), getCorrectValue('inverted', inverted)
        ));
    }

    const onWiredOpen = (rootX: number, rootY: number, width: number, height: number) => {
        setTimeout(() => {
            GetRoomEngine().areaSelectionManager.deactivate();

            setRootX(rootX);
            setRootY(rootY);
            setWidth(width);
            setLength(height);
        }, 50)
    }

    useNitroEvent<RoomEngineTriggerWidgetEvent>(RoomEngineTriggerWidgetEvent.REQUEST_AREA_HIDE, event =>
    {
        if(!CanManipulateFurniture(roomSession, event.objectId, event.category)) return;

        setObjectId(event.objectId);
        setCategory(event.category);

        const roomObject = GetRoomEngine().getRoomObject(event.roomId, event.objectId, event.category);

        const model = roomObject.model;

        setIsOn(roomObject.getState(0) === 1);
        setRootX(model.getValue<number>(RoomObjectVariable.FURNITURE_AREA_HIDE_ROOT_X) ?? 0);
        setRootY(model.getValue<number>(RoomObjectVariable.FURNITURE_AREA_HIDE_ROOT_Y) ?? 0);
        setWidth(model.getValue<number>(RoomObjectVariable.FURNITURE_AREA_HIDE_WIDTH) ?? 0);
        setLength(model.getValue<number>(RoomObjectVariable.FURNITURE_AREA_HIDE_LENGTH) ?? 0);
        setHideItems(model.getValue<number>(RoomObjectVariable.FURNITURE_AREA_HIDE_HIDE_ITEMS) === 1);
        setWalkable(model.getValue<number>(RoomObjectVariable.FURNITURE_AREA_HIDE_WALKABLE) === 1);
        setInverted(model.getValue<number>(RoomObjectVariable.FURNITURE_AREA_HIDE_INVERT) === 1);
    });

    useEffect(() =>
    {
        if(objectId === -1 && AreaHideMode.DEFAULT === mode) return;

        if(!isOn)
        {
            const callback = (rootX: number, rootY: number, width: number, height: number) =>
            {
                setRootX(rootX);
                setRootY(rootY);
                setWidth(width);
                setLength(height);
                setSelectionButtonDisabled(false);

                if(AreaHideMode.DEFAULT != mode) return;

                SendMessageComposer(new AreaHideUpdateMessageComposer(objectId, rootX, rootY, width, height, hideItems ? 1 : 0, walkable ? 1 : 0, inverted ? 1 : 0));
            };

            if(GetRoomEngine().areaSelectionManager.activate(callback))
            {
                GetRoomEngine().areaSelectionManager.setHighlight(rootX, rootY, width, length);
            }
        }
        else
        {
            GetRoomEngine().areaSelectionManager.deactivate();
        }
    }, [ objectId, isOn, rootX, rootY, width, length ]);

    return { objectId, category, isOn, onWiredOpen, setIsOn, rootX, setRootX, rootY, setRootY, width, setWidth, length, setLength, walkable, setWalkable, hideItems, setHideItems, inverted, setInverted, onClose, onInteract, selectionButtonDisabled, onSelectionButtonClicked, onClearButtonClicked, onCheckboxOptionChanged };
};

export const useFurnitureAreaHideWidget = useFurnitureAreaHideWidgetState;
