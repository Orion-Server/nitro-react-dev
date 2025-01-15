import {FC} from 'react';
import {WiredFurniType} from '../../../../api';
import {WiredActionBaseView} from './WiredActionBaseView';

export const WiredActionUserToItem: FC<{}> = props => {
    return (
        <WiredActionBaseView inputs={[
            {
                type: 'radio',
                label: 'Se o usuário estivesse andando:',
                options: [
                    'Continuar andando se for movido para junto do alvo',
                    'Continuar andando',
                    'Parar de andar'
                ],
                intParamIndex: 0
            }
        ]} requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID} hasSpecialInput={true}
                            advancedSettings={{
                                alwaysShow: true,
                                titles: ['Selecione a fonte do mobi:', 'Selecione a fonte do usuário:']
                            }}/>
    );
};
