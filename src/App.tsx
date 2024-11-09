import { AnimatePresence, motion } from 'framer-motion';

import {
    ConfigurationEvent,
    GetAssetManager,
    GetAvatarRenderManager,
    GetCommunication,
    GetConfiguration,
    GetLocalizationManager,
    GetRoomEngine,
    GetRoomSessionManager,
    GetSessionDataManager,
    GetSoundManager,
    GetStage,
    GetTexturePool,
    GetTicker,
    HabboWebTools,
    LegacyExternalInterface,
    LoadGameUrlEvent,
    NitroCommunicationDemoEvent,
    NitroEvent,
    NitroLogger,
    NitroVersion,
    PrepareRenderer,
    RoomEngineEvent
} from '@orion/nitro-renderer';
import {FC, useEffect, useState} from 'react';
import {GetUIVersion} from './api';
import {Base} from './common';
import {LoadingView} from './components/loading/LoadingView';
import {MainView} from './components/main/MainView';
import {useMessageEvent} from './hooks';
import {useCallback} from "react";
import {useNitroEvent} from "./hooks";

NitroVersion.UI_VERSION = GetUIVersion();

export const App: FC<{}> = props => {
    const [isReady, setIsReady] = useState(false);
    const [isError, setIsError] = useState(false);
    const [message, setMessage] = useState('Getting Ready');
    const [percent, setPercent] = useState(0);

    const totalSteps = 12;
    const valuePerStep = 100 / totalSteps;

    const increaseBarStep = () => {
        setPercent(prevValue => Math.round(prevValue + valuePerStep));
    }

    useMessageEvent<LoadGameUrlEvent>(LoadGameUrlEvent, event => {
        const parser = event.getParser();

        if (!parser) return;

        LegacyExternalInterface.callGame('showGame', parser.url);
    });

    useEffect(() => {
        const prepare = async (width: number, height: number) => {
            try {
                if (!window.NitroConfig) throw new Error('NitroConfig is not defined!');

                const renderer = await PrepareRenderer({
                    width,
                    height,
                    autoDensity: true,
                    backgroundAlpha: 0,
                    preference: 'webgl'
                });
                increaseBarStep();

                await GetConfiguration().init();
                increaseBarStep();

                GetTicker().maxFPS = GetConfiguration().getValue<number>('system.fps.max', 24);
                NitroLogger.LOG_DEBUG = GetConfiguration().getValue<boolean>('system.log.debug', true);
                NitroLogger.LOG_WARN = GetConfiguration().getValue<boolean>('system.log.warn', false);
                NitroLogger.LOG_ERROR = GetConfiguration().getValue<boolean>('system.log.error', false);
                NitroLogger.LOG_EVENTS = GetConfiguration().getValue<boolean>('system.log.events', false);
                NitroLogger.LOG_PACKETS = GetConfiguration().getValue<boolean>('system.log.packets', false);

                const assetUrls = GetConfiguration().getValue<string[]>('preload.assets.urls').map(url => GetConfiguration().interpolate(url)) ?? [];

                const wrapPromiseWithStep = async (promise: Promise<any>) => {
                    const result = await promise;
                    increaseBarStep();
                    return result;
                }

                await Promise.all(
                    [
                        wrapPromiseWithStep(GetAssetManager().downloadAssets(assetUrls)),
                        wrapPromiseWithStep(GetLocalizationManager().init()),
                        wrapPromiseWithStep(GetAvatarRenderManager().init()),
                        wrapPromiseWithStep(GetSoundManager().init()),
                        wrapPromiseWithStep(GetSessionDataManager().init()),
                        wrapPromiseWithStep(GetRoomSessionManager().init())
                    ]
                );

                await GetRoomEngine().init();
                increaseBarStep();

                await GetCommunication().init();
                increaseBarStep();

                // new GameMessageHandler();

                if (LegacyExternalInterface.available) LegacyExternalInterface.call('legacyTrack', 'authentication', 'authok', []);
                increaseBarStep();

                HabboWebTools.sendHeartBeat();

                setInterval(() => HabboWebTools.sendHeartBeat(), 10000);

                GetTicker().add(ticker => GetRoomEngine().update(ticker));
                GetTicker().add(ticker => renderer.render(GetStage()));
                GetTicker().add(ticker => GetTexturePool().run());
                increaseBarStep();

                setPercent(100);

                setIsReady(true);

                // handle socket close
                //canvas.addEventListener('webglcontextlost', () => instance.events.dispatchEvent(new NitroEvent(Nitro.WEBGL_CONTEXT_LOST)));
            } catch (err) {
                NitroLogger.error(err);
            }
        };

        prepare(window.innerWidth, window.innerHeight);
    }, []);

    return (
        <Base fit overflow="hidden" className={!(window.devicePixelRatio % 1) && 'image-rendering-pixelated'}>
            <AnimatePresence>
            {!isReady &&
                <motion.div initial={{opacity: 1}} animate={{opacity: 1}} exit={{opacity: 0}} style={{width: '100%', height: '100%'}}>
                    <LoadingView isError={isError} message={message} percent={percent}/>
                </motion.div>}
                </AnimatePresence>
            {isReady && <MainView/>}
            <Base id="draggable-windows-container"/>
        </Base>
    );
};
