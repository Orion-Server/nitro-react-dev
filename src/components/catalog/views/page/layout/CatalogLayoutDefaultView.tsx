import {FC} from 'react';
import {GetConfigurationValue, ProductTypeEnum} from '../../../../../api';
import {Column, Flex, LayoutImage, Text} from '../../../../../common';
import {useCatalog} from '../../../../../hooks';
import {CatalogAddOnBadgeWidgetView} from '../widgets/CatalogAddOnBadgeWidgetView';
import {CatalogItemGridWidgetView} from '../widgets/CatalogItemGridWidgetView';
import {CatalogLimitedItemWidgetView} from '../widgets/CatalogLimitedItemWidgetView';
import {CatalogPurchaseWidgetView} from '../widgets/CatalogPurchaseWidgetView';
import {CatalogSpinnerWidgetView} from '../widgets/CatalogSpinnerWidgetView';
import {CatalogTotalPriceWidget} from '../widgets/CatalogTotalPriceWidget';
import {CatalogViewProductWidgetView} from '../widgets/CatalogViewProductWidgetView';
import {CatalogLayoutProps} from './CatalogLayout.types';
import {LocalizeText} from "../../../../../api";
import {Button} from "../../../../../common";

export const CatalogLayoutDefaultView: FC<CatalogLayoutProps> = props => {
    const {page = null} = props;
    const {currentOffer = null, currentPage = null} = useCatalog();

    return (
        <>
            <Flex column={true} fullHeight={true} style={{gap: '2px'}}>
                <Column size={12}>
                    {!currentOffer &&
                        <Flex gap={2} column={true} style={{height: 240}}>
                            {!!page.localization.getImage(1) &&
                                <LayoutImage style={{height: "100%"}} imageUrl={page.localization.getImage(1)}/>}
                            {/*<Text center dangerouslySetInnerHTML={ { __html: page.localization.getText(0) } } />*/}
                        </Flex>}
                    {currentOffer &&
                        <>
                            <Flex overflow="hidden" style={{minHeight: 240}} position={'relative'}>
                                {(currentOffer.product.productType !== ProductTypeEnum.BADGE) &&
                                    <>
                                        <CatalogViewProductWidgetView/>
                                        <CatalogAddOnBadgeWidgetView className="bg-muted rounded bottom-1 end-1"/>
                                        {currentOffer && !currentOffer.bundlePurchaseAllowed && (<CatalogTotalPriceWidget className="credits-default-layout credits-bg px-2"/>)}
                                    </>}
                                {(currentOffer.product.productType === ProductTypeEnum.BADGE) &&
                                    <CatalogAddOnBadgeWidgetView className="scale-2"/>}
                            </Flex>
                        </>}
                </Column>
                <Column size={12} overflow="hidden" classNames={["grid-bg p-1"]} grow>
                    <CatalogItemGridWidgetView/>
                </Column>
                {currentOffer ?
                    <>
                        <Column gap={1} style={{minHeight: '57px'}} justifyContent={'end'}>
                            <CatalogLimitedItemWidgetView fullWidth/>
                            <Flex justifyContent="between" style={{minHeight: '28px'}}>
                                {currentOffer && currentOffer.bundlePurchaseAllowed && (<>
                                    <Column grow justifyContent={'center'} gap={1}>
                                        <CatalogSpinnerWidgetView/>
                                    </Column>
                                <CatalogTotalPriceWidget withText grow justifyContent="center" alignItems="center"/></>)}
                            </Flex>
                            <CatalogPurchaseWidgetView/>
                        </Column>
                    </> :
                    <>
                        <Column gap={1} style={{minHeight: '57px'}} justifyContent={"end"}>
                            <Flex justifyContent="between">
                                <Button size={"sm"} fullWidth className={'grid-bg'}>
                                    <Text bold={true} grow truncate variant={'gray'} style={{
                                        fontSize: '1.1em',
                                        color: '#777'
                                    }}>{LocalizeText('catalog.purchase.select.info')}</Text>
                                </Button>
                            </Flex>
                        </Column>
                    </>
                }
            </Flex>
        </>
    );
};
