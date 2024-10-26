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

export const CatalogLayoutDefaultView: FC<CatalogLayoutProps> = props => {
    const {page = null} = props;
    const {currentOffer = null, currentPage = null} = useCatalog();

    return (
        <>
            <Flex column={true} fullHeight={true}>
                <Column size={12}>
                    {!currentOffer &&
                        <Flex gap={2} column={true} classNames={["mt-2"]} style={{height: 240}}>
                            {!!page.localization.getImage(1) &&
                                <LayoutImage style={{height: "100%"}} imageUrl={page.localization.getImage(1)}/>}
                            {/*<Text center dangerouslySetInnerHTML={ { __html: page.localization.getText(0) } } />*/}
                        </Flex>}
                    {currentOffer &&
                        <>
                            <Flex overflow="hidden" style={{minHeight: 240}}>
                                {(currentOffer.product.productType !== ProductTypeEnum.BADGE) &&
                                    <>
                                        <CatalogViewProductWidgetView/>
                                        <CatalogAddOnBadgeWidgetView className="bg-muted rounded bottom-1 end-1"/>
                                    </>}
                                {(currentOffer.product.productType === ProductTypeEnum.BADGE) &&
                                    <CatalogAddOnBadgeWidgetView className="scale-2"/>}
                            </Flex>
                        </>}
                </Column>
                <Column size={12} overflow="hidden" classNames={["my-2 border border-muted rounded bg-gainsboro p-1"]}
                        grow>
                    <CatalogItemGridWidgetView/>
                </Column>
                {currentOffer ?
                    <>
                        <Column gap={1} classNames={["mt-auto"]}>
                            <CatalogLimitedItemWidgetView fullWidth/>
                            <Flex justifyContent="between">
                                <Column gap={1}>
                                    <Text bold={true} grow truncate>{currentOffer.localizationName}</Text>
                                    <CatalogSpinnerWidgetView/>
                                </Column>
                                <CatalogTotalPriceWidget justifyContent="end" alignItems="end"/>
                            </Flex>
                            <CatalogPurchaseWidgetView/>
                        </Column>
                    </> :
                    <>
                        <Column gap={1} classNames={["mt-auto"]} style={{minHeight: '67px'}} justifyContent={"end"}>
                            <Flex justifyContent="between">
                                <Column gap={1}>
                                    <Text bold={true} grow truncate>Escolha um item!</Text>
                                </Column>
                            </Flex>
                        </Column>
                    </>
                }
            </Flex>
        </>
    );
};
