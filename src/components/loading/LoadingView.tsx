import { FC, useMemo } from 'react';
import { Base, Column } from '../../common';
import {SnowflakeOverlay} from "components/snowflake/SnowflakeOverlay";
import {LoadingRandomMessage} from "components/loading/LoadingRandomMessage";

const generateRandomImageIndex = () => Math.floor(Math.random() * 30);


interface LoadingViewProps {
    isError?: boolean;
    message?: string;
    percent?: number;
}

export const LoadingView: FC<LoadingViewProps> = ({ isError = false, message = '', percent = 0 }) =>
{
    const randomImageIndex = useMemo(generateRandomImageIndex, []);

    return (
        <Column fullHeight alignItems="center" justifyContent="center" className="nitro-loading">
            {/*<SnowflakeOverlay active={true} />*/}
            <div className="loading-stories">
                <div className="loadingPhoto position-absolute" data-image={ randomImageIndex } />
                <div className="imageOverlay position-absolute"></div>
            </div>
            <Column className="text-center py-4" alignItems={'center'}>
                { isError && message ? (
                    <Base className="loading-message loading-error">{ message }</Base>
                ) : (
                    <>
                        <LoadingRandomMessage />
                        <div className="nitro-loading-bar">
                            <div className="nitro-loading-bar-inner" style={ { width: `${ percent }%` } } />
                        </div>
                        <div className="percent">
                            <p>{ percent.toFixed() }%</p>
                        </div>
                    </>
                ) }
            </Column>
        </Column>
    );
};
