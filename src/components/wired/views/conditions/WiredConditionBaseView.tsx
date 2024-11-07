import { FC, PropsWithChildren } from 'react';
import { WiredFurniType } from '../../../../api';
import {UniversalWiredViewProps} from "common/UniversalWiredView";
import {WiredType} from "common/UniversalWiredView";
import {UniversalWiredView} from "common/UniversalWiredView";
import {ReactNode} from "react";
import {WiredConditionMatchTypeSelector} from "common/WiredConditionMatchTypeSelector";

export type WiredConditionBaseViewProps = Omit<UniversalWiredViewProps, 'type'> & {
    matchTypeStrings?: string[],
};

export const WiredConditionBaseView: FC<PropsWithChildren<WiredConditionBaseViewProps>> = props =>
{
    const { requiresFurni = WiredFurniType.STUFF_SELECTION_OPTION_NONE, save = null, hasSpecialInput = false, children = null, ...rest } = props;

    const onSave = () => (save && save());

    const beforeAdvancedSliders: ReactNode[] = [];

    if (props.matchTypeStrings) {
        const matchTypeSelector = <WiredConditionMatchTypeSelector strings={props.matchTypeStrings} />;
        beforeAdvancedSliders.push(matchTypeSelector);
    }

    return (
        <UniversalWiredView type={WiredType.CONDITION} requiresFurni={ requiresFurni } hasSpecialInput={ hasSpecialInput } save={ onSave } beforeAdvancedSliders={beforeAdvancedSliders} {...rest}>
            { children }
        </UniversalWiredView>
    );
};
