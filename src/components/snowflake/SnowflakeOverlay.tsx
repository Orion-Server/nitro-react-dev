import Snowfall from "react-snowfall";
import {FC} from "react";
import {useState} from "react";
import {useEffect} from "react";
import {ILinkEventTracker} from "@orion/nitro-renderer/packages/api/src/common";
import {AddLinkEventTracker, RemoveLinkEventTracker} from "@orion/nitro-renderer/packages/utils/src/LinkTracker";

export const SnowflakeOverlay: FC<{active?: boolean}> = props => {
    const [isVisible, setIsVisible] = useState(props.active);

    useEffect(() => {
        const linkTracker: ILinkEventTracker = {
            linkReceived: (url: string) => {
                const parts = url.split('/');

                if (parts.length < 2) return;

                switch (parts[1]) {
                    case 'show':
                        setIsVisible(true);
                        return;
                    case 'hide':
                        setIsVisible(false);
                        return;
                    case 'toggle':
                        setIsVisible(prevValue => !prevValue);
                        return;
                }
            },
            eventUrlPrefix: 'snowflake/'
        };

        AddLinkEventTracker(linkTracker);

        return () => RemoveLinkEventTracker(linkTracker);
    }, []);
    return <div style={{
        zIndex: 1,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100dvw',
        height: '100dvh',
        pointerEvents: 'none'
    }}>
        {isVisible && <Snowfall/>}
    </div>
}
