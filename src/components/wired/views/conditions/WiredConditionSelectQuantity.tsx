import {WiredType} from "common/UniversalWiredView";
import {FC} from "react";
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredFurniType} from "api";

export const WiredConditionSelectQuantity: FC<{negative?: boolean}> = props => {
    const save = () => {
    }

    return (
        <UniversalWiredView
            type={WiredType.CONDITION}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID}
            save={save}
            inputs={[
                {
                    type: 'stack',
                    label: 'Escolha o tipo',
                    inputs: [
                        {
                            type: 'radio',
                            label: 'Escolha o tipo',
                            options: ['Menor que', 'Igual a', 'Maior que'],
                            intParamIndex: 0
                        },
                    ]
                },
                {
                    type: 'stack',
                    label: 'Comparar com:',
                    inputs: [
                        {
                            type: 'slider',
                            label: 'Escolha a quantidade',
                            min: 0,
                            max: 100,
                            intParamIndex: 1
                        },
                    ]
                }
            ]}
            advancedSettings={{
                titles: ['Selecione a fonte:'],
            }}
        />
    );
}
