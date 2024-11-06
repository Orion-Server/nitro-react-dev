import { FC, PropsWithChildren} from 'react';
import { WiredFurniType } from '../../../../api';
import {UniversalWiredViewProps} from "common/UniversalWiredView";
import {WiredType} from "common/UniversalWiredView";
import {UniversalWiredView} from "common/UniversalWiredView";

export type WiredActionBaseViewProps = Omit<UniversalWiredViewProps, 'type'>;

export const WiredActionBaseView: FC<PropsWithChildren<WiredActionBaseViewProps>> = props =>
{
    const { requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE, save = null, hasSpecialInput = false, children = null, ...rest } = props;

    return (
        <UniversalWiredView
            type={WiredType.ACTION}
            requiresFurni={ requiresFurni }
            hasSpecialInput={ hasSpecialInput }
            save={ save }
            {...rest}
        >
            { children }
        </UniversalWiredView>
    );
};
