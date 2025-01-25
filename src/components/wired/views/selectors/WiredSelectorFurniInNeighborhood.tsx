import {WiredType} from "common/UniversalWiredView";
import {FC} from "react";
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredFurniType} from "api";
import { WiredSelectorNeighborhoodWidget } from './utils/WiredSelectorNeighborhoodWidget';

export const WiredSelectorFurniInNeighborhood: FC<{}> = props => {
    const save = () => {
    }

    return (
        <UniversalWiredView
            customWidth={299}
            type={WiredType.SELECTOR}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE}
            beforeInputs={<WiredSelectorNeighborhoodWidget />}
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
            advancedSettings={{
                alwaysShow: true,
                titles: ['Perto de:'],
            }}
        />
    );
}
