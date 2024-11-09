import {FC} from "react";
import {useState} from "react";
import {useWired} from "hooks";
import {useEffect} from "react";
import {WiredActionBaseView} from "components/wired/views/actions/WiredActionBaseView";
import {WiredFurniType} from "api";

export const WiredActionAdjustCounterTime: FC<{}> = props => {
    const [ minutes, setMinutes ] = useState(0);
    const [ seconds, setSeconds ] = useState(0);

    const { intParams } = useWired();

    useEffect(() =>
    {
        setMinutes((intParams.length > 1) ? intParams[1] : 0);
        setSeconds((intParams.length > 2) ? intParams[2] / 2 : 0);
    }, [ intParams ]);

    return (
        <WiredActionBaseView inputs={[
            {
                type: 'radio',
                label: 'Escolha o tipo:',
                options: [
                    'Aumentar',
                    'Diminuir',
                    'Configurar valor'
                ],
                intParamIndex: 0
            },
            {
                type: 'slider',
                label: `${ minutes } minutos`,
                min: 0,
                max: 99,
                intParamIndex: 1
            },
            {
                type: 'slider',
                label: `${ seconds } segundos`,
                min: 0,
                max: 119,
                intParamIndex: 2
            }
        ]} requiresFurni={ WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_OR_BY_TYPE } hasSpecialInput={ true } advancedSettings={{
            titles: ['Selecione a fonte do mobi:']
        }} />
    );
}
