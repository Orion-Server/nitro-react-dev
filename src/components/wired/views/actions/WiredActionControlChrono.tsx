import {FC, useEffect} from 'react';
import {WiredFurniType} from '../../../../api';
import {WiredType} from "common/UniversalWiredView";
import {UniversalWiredView} from "common/UniversalWiredView";

export const WiredActionControlChrono: FC<{}> = props => {
    return (
        <UniversalWiredView
            type={WiredType.ACTION}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID}
            advancedSettings={{
                titles: ['Seleciona a fonte do mobi:'],
            }}
            inputs={[
                {
                    type: 'radio',
                    label: 'Selecione a opção',
                    options: [
                        'Começar',
                        'Parar',
                        'Reset',
                        'Pausa',
                        'Reiniciar'
                    ], intParamIndex: 0
                }
            ]}
        />
    );
};
