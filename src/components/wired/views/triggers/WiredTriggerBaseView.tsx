import {FC, PropsWithChildren} from 'react';
import {WiredFurniType} from '../../../../api';
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredType} from "common/UniversalWiredView";
import {UniversalWiredViewProps} from "common/UniversalWiredView";

export type WiredTriggerBaseViewProps =
Omit<UniversalWiredViewProps, 'type'>;

export const WiredTriggerBaseView: FC<PropsWithChildren<WiredTriggerBaseViewProps>> = props =>
{
    const { requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE, save = null, hasSpecialInput = false, children = null, ...rest } = props;

    const onSave = () => (save && save());

    return (
        <UniversalWiredView type={WiredType.TRIGGER} requiresFurni={ requiresFurni } hasSpecialInput={ hasSpecialInput } save={ onSave } {...rest}>
            { children }
        </UniversalWiredView>
    );
};
