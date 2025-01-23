import {WiredType} from "common/UniversalWiredView";
import {FC, ReactNode} from "react";
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredFurniType} from "api";
import { WiredSelectorAreaWidget } from './utils/WiredSelectorAreaWidget';

export const WiredSelectorFurniInArea: FC<{}> = props => {
    const save = () => {
    }

    return (
        <UniversalWiredView
            type={WiredType.SELECTOR}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE}
            beforeInputs={<WiredSelectorAreaWidget />}
            save={save}
            inputs={[
                {
                    type: 'stack',
                    label: 'Selecione as opções:',
                    inputs: [
                        {
                            type: 'checkbox',
                            label: 'Filtrar seleção existente',
                            intParamIndex: 0
                        },
                        {
                            type: 'checkbox',
                            label: 'Inverter',
                            intParamIndex: 1
                        },
                    ]
                }
            ]}
        />
    );
}
