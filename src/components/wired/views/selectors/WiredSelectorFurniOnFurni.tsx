import {WiredType} from "common/UniversalWiredView";
import {FC} from "react";
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredFurniType} from "api";

export const WiredSelectorFurniOnFurni: FC<{}> = props => {
    const save = () => {
    }

    return (
        <UniversalWiredView
            type={WiredType.SELECTOR}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE}
            save={save}
            inputs={[
                {
                    type: 'radio',
                    label: 'Opção de seleção de Mobis:',
                    options: [
                        'Mobis acima de Mobis',
                        'Mobis sob Mobis',
                        'Mobis na mesma altura',
                        'Todos os mobis do piso'
                    ],
                    intParamIndex: 2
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
            advancedSettings={{
                alwaysShow: true,
                titles: ['Selecione a fonte do Mobi:'],
            }}
        />
    );
}
