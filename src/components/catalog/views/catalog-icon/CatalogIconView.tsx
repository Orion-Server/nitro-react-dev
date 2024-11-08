import { FC, useMemo } from 'react';
import { GetConfigurationValue } from '../../../../api';
import { LayoutImage } from '../../../../common';

export interface CatalogIconViewProps
{
    icon: number;
    maxWidth?: number;
    maxHeight?: number;
    width?: number;
    height?: number;
}

export const CatalogIconView: FC<CatalogIconViewProps> = props =>
{
    const {
        icon = 0,
        maxWidth = 20,
        maxHeight = 20,
        width = "auto",
        height = "auto"
    } = props;

    const getIconUrl = useMemo(() =>
    {
        return ((GetConfigurationValue<string>('catalog.asset.icon.url')).replace('%name%', icon.toString()));
    }, [ icon ]);

    return <LayoutImage imageUrl={ getIconUrl } style={ { maxWidth, maxHeight, width, height, objectFit: 'contain', imageRendering: 'pixelated' } } />;
};
