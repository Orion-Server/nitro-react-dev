import {WiredType} from "common/UniversalWiredView";
import {FC} from "react";
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredFurniType} from "api";

export const WiredSelectorFurniWithAltitude: FC<{}> = props => {
    const save = () => {
    }

    return (
        <UniversalWiredView
            type={WiredType.SELECTOR}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE}
            save={save}
            inputs={[
                {
                    type: 'stack',
                    label: 'Escolha o tipo:',
                    inputs: [
                        {
                            type: 'radio',
                            options: ['Menor que', 'Igual a', 'Maior que'],
                            intParamIndex: 2
                        }
                    ]
                },
                {
                    type: 'slider',
                    label: `Selecionar altura:`,
                    min: 0,
                    max: 40,
                    step: 0.01,
                    showInput: true,
                    saveAsStringData: true
                },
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
