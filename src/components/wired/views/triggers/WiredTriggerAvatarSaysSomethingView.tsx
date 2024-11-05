import {GetSessionDataManager} from '@orion/nitro-renderer';
import {FC} from 'react';
import {LocalizeText, WiredFurniType} from '../../../../api';
import {WiredTriggerBaseView} from './WiredTriggerBaseView';

export const WiredTriggerAvatarSaysSomethingView: FC<{}> = props => {

    return (
        <WiredTriggerBaseView
            inputs={[
                {
                    type: 'stack', label: LocalizeText('wiredfurni.params.whatissaid'), inputs: [
                        {type: 'string'},
                    ]
                },
                {
                    type: 'stack', label: 'Escolha o tipo:', inputs: [
                        {
                            type: 'radio',
                            options: ['Contém palavra-chave', 'Combinação exata', 'Concordar com todo o texto'],
                            intParamIndex: 0
                        }
                    ]
                },
                {
                    type: 'stack', label: 'Selecione as opções:', inputs: [
                        {
                            type: 'checkbox',
                            label: 'Ocultar a mensagem do gatilho',
                            intParamIndex: 1
                        },
                        {
                            type: 'checkbox',
                            label: 'Somente o proprietário da sala pode',
                            intParamIndex: 2
                        }
                    ]
                }
            ]}
            requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE} hasSpecialInput={true} />
    );
};
