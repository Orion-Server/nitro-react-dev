import { FC, useEffect, useRef, useState } from 'react';
import { useWired } from '../../../../../hooks';
import { FloorAction } from '../../../../floorplan-editor/common/Constants';
import { NeighborhoodEditor, DefaultFloor } from './neighborhood/NeighborhoodEditor';
import { Base, Button, Column, Flex, Grid, Text } from '../../../../../common';
import { FaArrowDown, FaArrowLeft, FaArrowRight, FaArrowUp } from 'react-icons/fa';

interface WiredSelectorNeighborhoodWidgetProps {
    initialMap?: any;
    setCallback?: (callback: any) => void;
}

export const WiredSelectorNeighborhoodWidget: FC<{}> = (props: WiredSelectorNeighborhoodWidgetProps) => {
    const {
        initialMap = DefaultFloor,
        setCallback = () => {},
    } = props;

    const elementRef = useRef<HTMLDivElement>(null);
    const [ action, setAction ] = useState<FloorAction>(FloorAction.SET);
    const [ reference, setReference ] = useState<{ x: number, y: number }>({ x: 0, y: 0 });

    useEffect(() => {
        NeighborhoodEditor.instance.loadArray(initialMap);

        setTimeout(() => {
            NeighborhoodEditor.instance.renderTiles();
        }, 100);

        elementRef.current.scrollTo(NeighborhoodEditor.instance.renderer.canvas.width / 3, 0);

        setCallback(() => NeighborhoodEditor.instance.getCurrentTilemapArray())
    }, [initialMap, setCallback]);

    const setFloorAction = (action: FloorAction) => {
        setAction(action);
        NeighborhoodEditor.instance.currentAction = action;
    }

    const onReferenceChanged = (event: any, key: string) => {
        let value = event.target.value;

        if(value < -64 || value > 64) return;

        if (value === '' || !isNaN(Number(value))) {
            setReference({
                ...reference,
                [key]: value === '' ? '' : Number(value)
            });
        }
    }

    const onClickArrowButton = (scrollDirection: string) =>
    {
        const element = elementRef.current;

        if(!element) return;

        switch(scrollDirection)
        {
            case 'up':
                element.scrollBy({ top: -10 });
                break;
            case 'down':
                element.scrollBy({ top: 10 });
                break;
            case 'left':
                element.scrollBy({ left: -10 });
                break;
            case 'right':
                element.scrollBy({ left: 10 });
                break;
        }
    };

    const onPointerEvent = (event: PointerEvent) =>
    {
        event.preventDefault();

        switch(event.type)
        {
            case 'pointerout':
            case 'pointerup':
                NeighborhoodEditor.instance.onPointerRelease();
                break;
            case 'pointerdown':
                NeighborhoodEditor.instance.onPointerDown(event);
                break;
            case 'pointermove':
                NeighborhoodEditor.instance.onPointerMove(event);
                break;
        }
    };

    const isSmallScreen = () => window.innerWidth < 768;

    useEffect(() =>
    {
        const currentElement = elementRef.current;

        if(!currentElement) return;

        currentElement.appendChild(NeighborhoodEditor.instance.renderer.canvas);

        currentElement.addEventListener('pointerup', onPointerEvent);

        currentElement.addEventListener('pointerout', onPointerEvent);

        currentElement.addEventListener('pointerdown', onPointerEvent);

        currentElement.addEventListener('pointermove', onPointerEvent);

        return () =>
        {
            if(currentElement)
            {
                currentElement.removeEventListener('pointerup', onPointerEvent);

                currentElement.removeEventListener('pointerout', onPointerEvent);

                currentElement.removeEventListener('pointerdown', onPointerEvent);

                currentElement.removeEventListener('pointermove', onPointerEvent);
            }
        };
    }, [isSmallScreen]);

    const renderButton = (icon: string, buttonAction: FloorAction) => (
        <Button
            variant={"ghost"}
            classNames={["icon", icon, action === buttonAction ? 'active' : '']}
            onClick={ () => setFloorAction(buttonAction) }
            style={{padding: "0.80rem"}}></Button>
    )

    return <>
        <Column className="nitro-neighborhood-widget" gap={ 1 }>
            <Text variant={"default"} bold>Selecionar Pisos Vizinhos</Text>
            <Flex gap={ 2 }>
                { renderButton('icon-add', FloorAction.SET) }
                { renderButton('icon-remove', FloorAction.UNSET) }
                <hr className="my-1 bg-dark" style={{width: "1px", height: "21px", display: "inline-block"}}/>
                { renderButton('icon-reference', FloorAction.DOOR) }
            </Flex>
            <Base className="mt-2" overflow="hidden" innerRef={ elementRef } />
            <Flex gap={ 2 } justifyContent="end">
                <Flex gap={ 1 } justifyContent="center" alignItems="center" style={{fontSize: "0.75rem"}}>
                    <Text variant={"default"}>x:</Text>
                    <input min={-64} max={64} value={reference.x} type="number" className="form-control" style={{width: "30px"}} onChange={event => onReferenceChanged(event, "x")} placeholder="0" step="1" />
                </Flex>
                <Flex gap={ 1 } justifyContent="center" alignItems="center" style={{fontSize: "0.75rem"}}>
                    <Text variant={"default"}>y:</Text>
                    <input min={-64} max={64} value={reference.y} type="number" className="form-control" style={{width: "30px"}} onChange={event => onReferenceChanged(event, "y")} placeholder="0" step="1" />
                </Flex>
            </Flex>
        </Column>
    </>;
}
