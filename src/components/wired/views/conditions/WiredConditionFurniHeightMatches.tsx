import {FC} from "react";
import {WiredConditionBaseView} from "components/wired/views/conditions/WiredConditionBaseView";
import {WiredFurniType} from "api";

export const WiredConditionFurniHeightMatches: FC<{}> = props => {
    return (
        <WiredConditionBaseView inputs={[
            {
                type: 'radio',
                label: 'Escolha o tipo:',
                options: [
                    'Menor que',
                    'Igual',
                    'Maior que'
                ],
                intParamIndex: 0
            },
            {
                type: 'slider',
                label: `Selecionar altura:`,
                min: 0,
                max: 80,
                step: 0.1,
                showInput: true,
                saveAsStringData: true
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE } hasSpecialInput={ true } advancedSettings={{
            titles: ['Selecione a fonte do mobi:']
        }} />
    );
}
