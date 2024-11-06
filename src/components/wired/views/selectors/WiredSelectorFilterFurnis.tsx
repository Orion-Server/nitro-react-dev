import {WiredType} from "common/UniversalWiredView";
import {FC} from "react";
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredFurniType} from "api";

export const WiredSelectorFilterFurnis: FC<{}> = props => {
    return (
        <UniversalWiredView
            type={WiredType.SELECTOR}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE}
            inputs={[
                {
                    type: 'slider',
                    label: 'Filtrar quantidade:',
                    min: 1,
                    max: 1000,
                    showInput: true,
                    intParamIndex: 0
                }
            ]}
        />
    );
}
