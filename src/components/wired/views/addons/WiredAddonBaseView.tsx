import { FC, PropsWithChildren } from 'react';
import { WiredFurniType } from '../../../../api';
import { WiredBaseView } from '../WiredBaseView';
import {UniversalWiredViewProps} from "common/UniversalWiredView";
import {WiredType} from "common/UniversalWiredView";
import {UniversalWiredView} from "common/UniversalWiredView";

export type WiredAddonBaseViewProps =
Omit<UniversalWiredViewProps, 'type'>;

export const WiredAddonBaseView: FC<PropsWithChildren<WiredAddonBaseViewProps>> = props =>
{
    const { requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE, save = null, hasSpecialInput = false, children = null, ...rest } = props;

    const onSave = () => (save && save());

    return (
        <UniversalWiredView type={WiredType.EXTRA} requiresFurni={ requiresFurni } hasSpecialInput={ hasSpecialInput } save={ onSave } {...rest}>
            { children }
        </UniversalWiredView>
    );
};
