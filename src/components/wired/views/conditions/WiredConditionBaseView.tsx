import { FC, PropsWithChildren } from 'react';
import { WiredFurniType } from '../../../../api';
import {UniversalWiredViewProps} from "common/UniversalWiredView";
import {WiredType} from "common/UniversalWiredView";
import {UniversalWiredView} from "common/UniversalWiredView";

export type WiredConditionBaseViewProps = Omit<UniversalWiredViewProps, 'type'>;

export const WiredConditionBaseView: FC<PropsWithChildren<WiredConditionBaseViewProps>> = props =>
{
    const { requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE, save = null, hasSpecialInput = false, children = null, ...rest } = props;

    const onSave = () => (save && save());

    return (
        <UniversalWiredView type={WiredType.CONDITION} requiresFurni={ requiresFurni } hasSpecialInput={ hasSpecialInput } save={ onSave } {...rest}>
            { children }
        </UniversalWiredView>
    );
};
