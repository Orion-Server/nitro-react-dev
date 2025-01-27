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
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE}
            save={save}
            inputs={[
                {
                    type: 'radio',
                    label: 'Escolha o tipo',
                    options: ['Menor que', 'Igual a', 'Maior que'],
                    intParamIndex: 0
                },
                {
                    type: 'slider',
                    label: 'Escolha a quantidade',
                    min: 0,
                    max: 1000,
                    showInput: true,
                    intParamIndex: 1
                },
            ]}
            advancedSettings={{
                titles: ['Selecione a fonte:'],
            }}
        />
    );
}
