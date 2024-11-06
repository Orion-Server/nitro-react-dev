// import { CreateLinkEvent, GetGuestRoomResultEvent, GetRoomEngine, NavigatorSearchComposer, RateFlatMessageComposer } from '@orion/nitro-renderer';
// import { AnimatePresence, motion } from 'framer-motion';
// import { FC, useEffect, useState } from 'react';
// import { GetConfigurationValue, LocalizeText, SendMessageComposer } from '../../../../api';
// import { Base, Column, Flex, Text, classNames } from '../../../../common';
// import { useMessageEvent, useNavigator, useRoom } from '../../../../hooks';

// export const RoomToolsWidgetView: FC<{}> = props =>
// {
//     const [ isZoomedIn, setIsZoomedIn ] = useState<boolean>(false);
//     const [ roomName, setRoomName ] = useState<string>(null);
//     const [ roomOwner, setRoomOwner ] = useState<string>(null);
//     const [ roomTags, setRoomTags ] = useState<string[]>(null);
//     const [ isOpen, setIsOpen ] = useState<boolean>(false);
//     const { navigatorData = null } = useNavigator();
//     const { roomSession = null } = useRoom();

//     const handleToolClick = (action: string, value?: string) =>
//     {
//         switch(action)
//         {
//             case 'settings':
//                 CreateLinkEvent('navigator/toggle-room-info');
//                 return;
//             case 'zoom':
//                 setIsZoomedIn(prevValue =>
//                 {
//                     if(GetConfigurationValue('room.zoom.enabled', true))
//                     {
//                         const scale = GetRoomEngine().getRoomInstanceRenderingCanvasScale(roomSession.roomId, 1);
//                         GetRoomEngine().setRoomInstanceRenderingCanvasScale(roomSession.roomId, 1, scale === 1 ? 0.5 : 1);
//                     }
//                     else
//                     {
//                         const geometry = GetRoomEngine().getRoomInstanceGeometry(roomSession.roomId, 1);

//                         if(geometry) geometry.performZoom();
//                     }

//                     return !prevValue;
//                 });
//                 return;
//             case 'chat_history':
//                 CreateLinkEvent('chat-history/toggle');
//                 return;
//             case 'like_room':
//                 SendMessageComposer(new RateFlatMessageComposer(1));
//                 return;
//             case 'toggle_room_link':
//                 CreateLinkEvent('navigator/toggle-room-link');
//                 return;
//             case 'navigator_search_tag':
//                 CreateLinkEvent(`navigator/search/${ value }`);
//                 SendMessageComposer(new NavigatorSearchComposer('hotel_view', `tag:${ value }`));
//                 return;
//         }
//     };

//     useMessageEvent<GetGuestRoomResultEvent>(GetGuestRoomResultEvent, event =>
//     {
//         const parser = event.getParser();

//         if(!parser.roomEnter || (parser.data.roomId !== roomSession.roomId)) return;

//         if(roomName !== parser.data.roomName) setRoomName(parser.data.roomName);
//         if(roomOwner !== parser.data.ownerName) setRoomOwner(parser.data.ownerName);
//         if(roomTags !== parser.data.tags) setRoomTags(parser.data.tags);
//     });

//     useEffect(() =>
//     {
//         setIsOpen(true);

//         const timeout = setTimeout(() => setIsOpen(false), 5000);

//         return () => clearTimeout(timeout);
//     }, [ roomName, roomOwner, roomTags ]);

//     return (
//         <Flex className="nitro-room-tools-container" gap={ 2 }>
//             <Column center className="nitro-room-tools p-2">
//                 <Base pointer title={ LocalizeText('room.settings.button.text') } className="icon-bright-on-hover icon icon-cog" onClick={ () => handleToolClick('settings') } />
//                 <Base pointer title={ LocalizeText('room.zoom.button.text') } onClick={ () => handleToolClick('zoom') } className={ classNames('icon', (!isZoomedIn && 'icon-zoom-less'), (isZoomedIn && 'icon-zoom-more')) } />
//                 <Base pointer title={ LocalizeText('room.chathistory.button.text') } onClick={ () => handleToolClick('chat_history') } className="icon-bright-on-hover icon icon-chat-history" />
//                 { navigatorData.canRate &&
//                     <Base pointer title={ LocalizeText('room.like.button.text') } onClick={ () => handleToolClick('like_room') } className="icon-bright-on-hover icon icon-like-room" /> }
//             </Column>
//             <Column justifyContent="center">
//                 <AnimatePresence>
//                     { isOpen &&
//                         <motion.div
//                             initial={ { x: -400 }}
//                             animate={ { x: 0 }}
//                             exit={ { x: -400 }}>
//                             <Column center>
//                                 <Column className="nitro-room-tools-info rounded py-2 px-3">
//                                     <Column gap={ 1 }>
//                                         <Text wrap variant="white" fontSize={ 4 }>{ roomName }</Text>
//                                         <Text variant="muted" fontSize={ 5 }>{ roomOwner }</Text>
//                                     </Column>
//                                     { roomTags && roomTags.length > 0 &&
//                                 <Flex gap={ 2 }>
//                                     { roomTags.map((tag, index) => <Text key={ index } small pointer variant="white" className="rounded bg-primary p-1" onClick={ () => handleToolClick('navigator_search_tag', tag) }>#{ tag }</Text>) }
//                                 </Flex> }
//                                 </Column>
//                             </Column>
//                         </motion.div> }
//                 </AnimatePresence>
//             </Column>
//         </Flex>
//     );
// };
import Snowfall from 'react-snowfall';
import { AnimatePresence, motion } from 'framer-motion';
import {
    GetGuestRoomResultEvent,
    NavigatorSearchComposer,
    RateFlatMessageComposer,
    RoomDataParser,
    GetRoomEngine,
    CreateLinkEvent,
} from '@orion/nitro-renderer';
import { FC, useEffect, useState } from 'react';
import {
    LocalizeText,
    SendMessageComposer,
    SetLocalStorage,
    TryVisitRoom,
} from '../../../../api';
import {
    Base,
    Column,
    Flex,
    Text,
    classNames,
} from '../../../../common';
import { useMessageEvent, useNavigator, useRoom } from '../../../../hooks';

const RoomToolItem = ({ actionKey, disabled = false, iconClassname, localizationTooltipKey, localizationStringKey, handleToolClick }: {
    disabled?: boolean,
    iconClassname: string;
    localizationTooltipKey: string;
    localizationStringKey: string;
    actionKey: string;
    handleToolClick: (action: string, value?: string) => void;
}) =>
{
    const [isHovered, setIsHovered] = useState<boolean>(false);
    const [isActive, setIsActive] = useState<boolean>(false);
    return (<Flex
        className={classNames(
            'w-100',
            disabled && 'room-tool-item-disabled'
        )}
        onClick={() => handleToolClick(actionKey)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseDown={() => setIsActive(true)}
        onMouseUp={() => setIsActive(false)}
        justifyContent='start'
        alignItems='center'
        pointer
        style={{
            height: '21px',
            gap: '12px'
        }}
    >
        <Flex
            justifyContent='center'
            alignItems='center'
            style={{
                width: '22px',
            }}>
            <Base
                pointer
                title={LocalizeText(
                    localizationTooltipKey
                )}
                className={classNames(
                    'icon', disabled? "" : (isActive? 'icon-active-darker' : (isHovered? 'icon-bright' : 'icon-dark')), iconClassname
                )}
            />
        </Flex>
        <Text
            variant="gray"
            underline
        >
            {LocalizeText(
                localizationStringKey
            )}
        </Text>
    </Flex>);
};

export const RoomToolsWidgetView: FC<{}> = (props) =>
{
    const [isZoomedIn, setIsZoomedIn] = useState<boolean>(false);
    const [roomName, setRoomName] = useState<string>(null);
    const [roomOwner, setRoomOwner] = useState<string>(null);
    const [roomTags, setRoomTags] = useState<string[]>(null);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isOpenHistory, setIsOpenHistory] = useState<boolean>(false);
    const [show, setShow] = useState(true);
    const [roomHistory, setRoomHistory] = useState<
        { roomId: number; roomName: string }[]
    >([]);
    const { navigatorData = null } = useNavigator();
    const { roomSession = null } = useRoom();

    const [snowflakeActive, setSnowflakeActive] = useState<boolean>(false);

    const handleToolClick = (action: string, value?: string) =>
    {
        switch (action)
        {
            case 'settings':
                CreateLinkEvent('navigator/toggle-room-info');
                return;
            case 'zoom':
                setIsZoomedIn((prevValue) =>
                {
                    let scale =
                        GetRoomEngine().getRoomInstanceRenderingCanvasScale(
                            roomSession.roomId,
                            1
                        );

                    if (!prevValue) scale /= 2;
                    else scale *= 2;

                    GetRoomEngine().setRoomInstanceRenderingCanvasScale(
                        roomSession.roomId,
                        1,
                        scale
                    );

                    return !prevValue;
                });
                return;
            case 'chat_history':
                CreateLinkEvent('chat-history/toggle');
                return;
            case 'like_room':
                SendMessageComposer(new RateFlatMessageComposer(1));
                return;
            case 'toggle_room_link':
                CreateLinkEvent('navigator/toggle-room-link');
                return;
            case 'navigator_search_tag':
                CreateLinkEvent(`navigator/search/${value}`);
                SendMessageComposer(
                    new NavigatorSearchComposer('hotel_view', `tag:${value}`)
                );
                return;
            case 'room_history':
                if (roomHistory.length > 0)
                    setIsOpenHistory((prevValue) => !prevValue);
                return;
            case 'room_history_back':
                TryVisitRoom(
                    roomHistory[
                        roomHistory.findIndex(
                            (room) =>
                                room.roomId === navigatorData.currentRoomId
                        ) - 1
                    ].roomId
                );
                return;
            case 'room_history_next':
                TryVisitRoom(
                    roomHistory[
                        roomHistory.findIndex(
                            (room) =>
                                room.roomId === navigatorData.currentRoomId
                        ) + 1
                    ].roomId
                );
                return;
            case 'toggle_snowflake':
                CreateLinkEvent('snowflake/toggle');
                return;
        }
    };

    const onChangeRoomHistory = (roomId: number, roomName: string) =>
    {
        let newStorage = JSON.parse(
            window.localStorage.getItem('nitro.room.history')
        );

        if (
            newStorage &&
            newStorage.filter((room: RoomDataParser) => room.roomId === roomId)
                .length > 0
        )
            return;

        if (newStorage && newStorage.length >= 10) newStorage.shift();

        const newData = !newStorage
            ? [{ roomId: roomId, roomName: roomName }]
            : [...newStorage, { roomId: roomId, roomName: roomName }];

        setRoomHistory(newData);
        return SetLocalStorage('nitro.room.history', newData);
    };

    useMessageEvent<GetGuestRoomResultEvent>(
        GetGuestRoomResultEvent,
        (event) =>
        {
            const parser = event.getParser();

            if (!parser.roomEnter || parser.data.roomId !== roomSession.roomId)
                return;

            if (roomName !== parser.data.roomName)
                setRoomName(parser.data.roomName);
            if (roomOwner !== parser.data.ownerName)
                setRoomOwner(parser.data.ownerName);
            if (roomTags !== parser.data.tags) setRoomTags(parser.data.tags);

            onChangeRoomHistory(parser.data.roomId, parser.data.roomName);
        }
    );

    useEffect(() =>
    {
        const handleTabClose = () =>
        {
            if (JSON.parse(window.localStorage.getItem('nitro.room.history')))
                window.localStorage.removeItem('nitro.room.history');
        };

        window.addEventListener('beforeunload', handleTabClose);

        return () =>
        {
            window.removeEventListener('beforeunload', handleTabClose);
        };
    }, []);

    useEffect(() =>
    {
        setIsOpen(true);

        const timeout = setTimeout(() => setIsOpen(false), 5000);

        return () => clearTimeout(timeout);
    }, [roomName, roomOwner, roomTags, show]);

    useEffect(() =>
    {
        setRoomHistory(
            JSON.parse(window.localStorage.getItem('nitro.room.history')) ?? []
        );
    }, []);

    const hasNoRoomInHistory = !roomHistory || roomHistory.length === 0;
    const hasMoreThanOneRoomInHistory = roomHistory && roomHistory.length > 1;
    const isOnFirstRoomOfHistory = roomHistory[0]?.roomId === navigatorData.currentRoomId;
    const isOnLastRoomOfHistory = roomHistory[roomHistory.length - 1]?.roomId === navigatorData.currentRoomId;

    return (
        <Flex className="nitro-room-tools-container" gap={2}>
            <div
                className="btn-toggle toggle-roomtool d-flex align-items-center"
                onClick={() => setShow(!show)}
            >
                <div className={'toggle-icon ' + (!show ? 'right' : 'left')} />
            </div>
            <AnimatePresence>
                {show && (
                    <motion.div key="room-tools" initial={{ x: -400, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -400, opacity: 0 }} transition={{ ease: 'easeOut', duration: 0.15 }} style={{
                        width: '100%',
                        display: 'flex',
                        height: '100%',
                        gap: '10px',
                    }}>
                        <Column
                            key="room-tools1"
                            gap={0}
                            center
                            className="nitro-room-tools"
                        >
                            <Flex>
                                <Column center className="margin-icons p-2" gap={1}>
                                    <RoomToolItem actionKey="settings" iconClassname="icon-cog" localizationTooltipKey="room.settings.button.text" localizationStringKey="room.settings.button.text" handleToolClick={handleToolClick} />
                                    <RoomToolItem actionKey="zoom" iconClassname={classNames(!isZoomedIn && 'icon-zoom-less', isZoomedIn && 'icon-zoom-more')} localizationTooltipKey="room.zoom.button.text" localizationStringKey="room.zoom.button.text" handleToolClick={handleToolClick} />
                                    <RoomToolItem actionKey="chat_history" iconClassname="icon-chat-history" localizationTooltipKey="room.chathistory.button.text" localizationStringKey="room.chathistory.button.text" handleToolClick={handleToolClick} />
                                    {!navigatorData.currentRoomOwner && <RoomToolItem disabled={!navigatorData.canRate} actionKey="like_room" iconClassname="icon-like-room" localizationTooltipKey="room.like.button.text" localizationStringKey="room.like.button.text" handleToolClick={handleToolClick} />}
                                    <RoomToolItem actionKey="toggle_room_link" iconClassname="icon-room-link" localizationTooltipKey="navigator.embed.caption" localizationStringKey="navigator.embed.caption" handleToolClick={handleToolClick} />
                                    <RoomToolItem iconClassname={'icon-snowflake'} localizationTooltipKey={'Valeu, natalina!'} localizationStringKey={'Valeu, natalina!'} actionKey={'toggle_snowflake'} handleToolClick={handleToolClick} />
                                </Column>
                            </Flex>
                            <Flex justifyContent="center">
                                <Base
                                    pointer={
                                        hasMoreThanOneRoomInHistory &&
                                    !isOnFirstRoomOfHistory
                                    }
                                    title={LocalizeText(
                                        'room.history.button.back.tooltip'
                                    )}
                                    className={`icon ${
                                        hasNoRoomInHistory ||
                                    isOnFirstRoomOfHistory
                                            ? 'icon-room-history-back-disabled'
                                            : 'icon-room-history-back-enabled icon-bright-on-hover'
                                    }`}
                                    onClick={() =>
                                        hasNoRoomInHistory ||
                                    isOnFirstRoomOfHistory
                                            ? null
                                            : handleToolClick('room_history_back')
                                    }
                                />
                                <Base
                                    pointer={hasMoreThanOneRoomInHistory}
                                    title={LocalizeText(
                                        'room.history.button.tooltip'
                                    )}
                                    className={`icon ${
                                        hasMoreThanOneRoomInHistory
                                            ? 'icon-room-history-enabled icon-bright-on-hover'
                                            : 'icon-room-history-disabled'
                                    } margin-button-history`}
                                    onClick={() =>
                                        hasMoreThanOneRoomInHistory
                                            ? handleToolClick('room_history')
                                            : null
                                    }
                                />
                                <Base
                                    pointer={
                                        hasMoreThanOneRoomInHistory &&
                                    !isOnLastRoomOfHistory
                                    }
                                    title={LocalizeText(
                                        'room.history.button.forward.tooltip'
                                    )}
                                    className={`icon ${
                                        hasNoRoomInHistory ||
                                    isOnLastRoomOfHistory
                                            ? 'icon-room-history-next-disabled'
                                            : 'icon-room-history-next-enabled icon-bright-on-hover'
                                    }`}
                                    onClick={() =>
                                        hasNoRoomInHistory ||
                                    isOnLastRoomOfHistory
                                            ? null
                                            : handleToolClick('room_history_next')
                                    }
                                />
                            </Flex>
                        </Column>
                        <Flex
                            className="nitro-room-tools-history"
                            style={{
                                bottom: navigatorData.currentRoomOwner ? '155px' : '180px',
                            }}
                        >

                            {/* <TransitionAnimation
                            type={TransitionAnimationTypes.SLIDE_LEFT}
                            inProp={isOpenHistory}
                        > */}
                            {isOpenHistory && (
                                <Column center>
                                    <Column className="nitro-room-history" style={{padding: '10px'}}>
                                        <Column gap={null} style={{gap: '12px'}}>
                                            {roomHistory.length > 0 &&
                                            roomHistory.map((history) =>
                                            {
                                                return (
                                                    <Text
                                                        className='room-history-item'
                                                        key={history.roomId}
                                                        // bold={
                                                        //     history.roomId ===
                                                        //     navigatorData.currentRoomId
                                                        // }
                                                        variant={
                                                            history.roomId ===
                                                            navigatorData.currentRoomId
                                                                ? 'white'
                                                                : 'gray'
                                                        }
                                                        pointer
                                                        onClick={() =>
                                                            TryVisitRoom(
                                                                history.roomId
                                                            )
                                                        }
                                                    >
                                                        {history.roomName}
                                                    </Text>
                                                );
                                            })}
                                        </Column>
                                    </Column>
                                </Column>
                            )}
                            {/* </TransitionAnimation> */}
                        </Flex>
                        <Column justifyContent="center">
                            {/* <TransitionAnimation
                            type={TransitionAnimationTypes.SLIDE_LEFT}
                            inProp={isOpen}
                            timeout={300}
                        > */}

                            <AnimatePresence>
                                {isOpen && <motion.div key="room-info" initial={{ x: 0, opacity: 1 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -400, opacity: 0 }} transition={{ ease: 'easeOut', duration: 0.15 }}>
                                    <Column justifyContent={"end"}>
                                        <Column className="nitro-room-tools-info rounded py-2 px-3">
                                            <Column gap={1}>
                                                <Text wrap variant="white" bold fontSize={5}>
                                                    {roomName}
                                                </Text>
                                                <Text variant="gray" bold fontSize={5}>
                                                    por {roomOwner}
                                                </Text>
                                            </Column>
                                            {roomTags && roomTags.length > 0 && (
                                                <Flex gap={2}>
                                                    {roomTags.map((tag, index) =>
                                                    {
                                                        if (tag === '') return null;
                                                        return (<Text
                                                            key={index}
                                                            small
                                                            pointer
                                                            variant="white"
                                                            className="rounded bg-primary p-1"
                                                            onClick={() =>
                                                                handleToolClick(
                                                                    'navigator_search_tag',
                                                                    tag
                                                                )
                                                            }
                                                        >
                                                    #{tag}
                                                        </Text>
                                                        );
                                                    })}
                                                </Flex>
                                            )}
                                        </Column>
                                    </Column>
                                </motion.div>}
                            </AnimatePresence>
                            {/* </TransitionAnimation> */}
                        </Column>
                    </motion.div>
                )}
            </AnimatePresence>
        </Flex>
    );
};
