import { FC, useEffect, useState } from 'react';
import { GetOwnRoomObject, LocalizeText, WiredFurniType } from '../../../../api';
import { Button, Column, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredConditionBaseView } from './WiredConditionBaseView';
import { RoomObjectVariable } from '@orion/nitro-renderer';

export const WiredConditionActorHasHandItemView: FC<{}> = props =>
{
    const [ handItemId, setHandItemId ] = useState(-1);
    const { trigger = null, setIntParams = null } = useWired();

    const save = () => setIntParams([ handItemId ]);

    const copyAvatarHanditem = () => {
        const roomObject = GetOwnRoomObject();

        if(roomObject == null) return;

        const carryId = roomObject.model.getValue<number>(RoomObjectVariable.FIGURE_CARRY_OBJECT);

        if((carryId > 0) && (carryId < 999999)) {
            setHandItemId(carryId);
        }
    }

    useEffect(() =>
    {
        setHandItemId((trigger.intData.length > 0) ? trigger.intData[0] : 0);
    }, [ trigger ]);

    return (
        <WiredConditionBaseView requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } save={ save }>
            <Column gap={ 1 }>
                <Text bold>{ LocalizeText('wiredfurni.params.handitem') }</Text>
                <input type="number" className="form-control form-control-sm" value={handItemId} onChange={ event => setHandItemId(Number(event.target.value)) } />
                <Button onClick={copyAvatarHanditem}>{ LocalizeText('wiredfurni.params.handitem.copy') }</Button>
            </Column>
        </WiredConditionBaseView>
    );
};
