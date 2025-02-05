import {WiredType} from "common/UniversalWiredView";
import {FC, useEffect, useState} from "react";
import {UniversalWiredView} from "common/UniversalWiredView";
import {WiredFurniType, WiredSelectionVisualizer} from "api";
import { WiredSelectorNeighborhoodWidget } from './utils/WiredSelectorNeighborhoodWidget';
import { useWired } from '../../../../hooks';
import { DefaultFloor } from './utils/neighborhood/NeighborhoodEditor';

export const WiredSelectorFurniInNeighborhood: FC<{}> = props => {
    const [ floorMap, setFloorMap ] = useState(null);
    const [ saveCallback, setSaveCallback ] = useState(null);
    const [ selectedNearSource, setSelectedNearSource ] = useState(null);

    const { trigger = null, setStringParam = null, advancedData, clearSelectionShaderFromFurni } = useWired();

    useEffect(() => {
        setSelectedNearSource(advancedData[0])

        if(advancedData[0] != 12) {
            clearSelectionShaderFromFurni();
        }
    }, [advancedData])

    useEffect(() => {
        var floorMap = DefaultFloor;

        if (trigger.stringData !== null && trigger.stringData.length && trigger.stringData != "[]") {
            const parsedFloorMap = JSON.parse(trigger.stringData);

            if(parsedFloorMap.hasOwnProperty("door") && parsedFloorMap.hasOwnProperty("tiles")) {
                floorMap = parsedFloorMap;
            }
        }

        setFloorMap(floorMap);
    }, [trigger])

    const save = () => {
        setStringParam(JSON.stringify(saveCallback()));
    }

    return (
        <UniversalWiredView
            type={WiredType.SELECTOR}
            customWidth={299}
            requiresFurni={selectedNearSource == 12 ? WiredFurniType.STUFF_SELECTION_OPTION_BY_ID_BY_TYPE_OR_FROM_CONTEXT : WiredFurniType.STUFF_SELECTION_OPTION_NONE}
            beforeInputs={<WiredSelectorNeighborhoodWidget initialMap={floorMap} setCallback={setSaveCallback} />}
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
