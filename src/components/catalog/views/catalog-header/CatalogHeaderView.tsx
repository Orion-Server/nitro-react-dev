import { FC, useEffect, useState } from 'react';
import { GetConfigurationValue } from '../../../../api';
import { Flex } from '../../../../common';
import {useCatalog} from "hooks";
import {Base} from "../../../../common";
import {CatalogIconView} from "components/catalog/views/catalog-icon/CatalogIconView";
import {Text} from "../../../../common";

export interface CatalogHeaderViewProps
{
    imageUrl?: string;
}

export const CatalogHeaderView: FC<CatalogHeaderViewProps> = props =>
{
    const { imageUrl = null } = props;
    const [ displayImageUrl, setDisplayImageUrl ] = useState('');
    const {rootNode = null, currentPage = null, getNodeById = null} = useCatalog();

    useEffect(() =>
    {
        setDisplayImageUrl(imageUrl ?? GetConfigurationValue<string>('catalog.asset.image.url').replace('%name%', 'catalog_header_roombuilder'));
    }, [ imageUrl ]);


    const hasPageInfo = currentPage && rootNode && getNodeById;
       const pageNode = hasPageInfo? getNodeById(currentPage.pageId, rootNode) : null;

       console.debug({pageNode, currentPage})

    return <Flex center fullWidth className="nitro-catalog-header" style={{position: "relative"}}>
        <Base fullWidth fullHeight className={'page-image'} style={{
            position: "absolute",
            zIndex: 1,
            backgroundImage: `url(${ displayImageUrl })`,
            imageRendering: 'pixelated'
        }} />
        <Base fullWidth fullHeight style={{backgroundColor: "rgba(21,66,87)", zIndex: 2, opacity: 0.90, position: 'absolute'}} />
        <Flex style={{padding: "12px 10px 10px 20px", gap: "20px", zIndex: 3}} fullWidth fullHeight alignItems={"center"}>
            <CatalogIconView icon={ pageNode?.iconId } width={30} height={30} maxWidth={30} maxHeight={30} />
            <Flex fullWidth fullHeight column justifyContent={'center'}>
                <Text variant={"white"} bold fontSize={5}>{pageNode?.localization}</Text>
                <Text className={'catalog-page-description'} variant={"white"} style={{fontSize: '1em'}} dangerouslySetInnerHTML={ { __html: currentPage?.localization.getText(0) } }></Text>
            </Flex>
        </Flex>
    </Flex>;
};
