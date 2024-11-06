import { FC, useEffect, useState } from 'react';
import { GetOwnRoomObject, LocalizeText, WiredFurniType } from '../../../../api';
import { Button, Column, Text } from '../../../../common';
import { useWired } from '../../../../hooks';
import { WiredConditionBaseView } from './WiredConditionBaseView';
import { RoomObjectVariable } from '@orion/nitro-renderer';
import {WiredDynamicInputs} from "common/WiredDynamicInputs";

export const WiredConditionActorHasHandItemView: FC<{}> = props =>
{
    const [ handItemId, setHandItemId ] = useState(-1);
    const { intParams, setIntParams = null } = useWired();

    const copyAvatarHanditem = () => {
        const roomObject = GetOwnRoomObject();

        if(roomObject == null) return;

        const carryId = roomObject.model.getValue<number>(RoomObjectVariable.FIGURE_CARRY_OBJECT);

        if((carryId > 0) && (carryId < 999999)) {
            setIntParams([carryId]);
        }
    }

    return (
        <WiredConditionBaseView
            requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_NONE } hasSpecialInput={ true } >
            <Column gap={ 1 }>
                <WiredDynamicInputs inputs={[
                {type: 'stack',
                    label: LocalizeText('wiredfurni.params.handitem'),
                    inputs: [
                        {type: 'number', intParamIndex: 0}
                    ]
                }
            ]} />
                <Button onClick={copyAvatarHanditem}>{ LocalizeText('wiredfurni.params.handitem.copy') }</Button>
            </Column>
        </WiredConditionBaseView>
    );
};
