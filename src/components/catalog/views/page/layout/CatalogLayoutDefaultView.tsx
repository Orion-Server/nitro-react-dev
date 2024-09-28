import { FC } from 'react';
import { GetConfigurationValue, ProductTypeEnum } from '../../../../../api';
import { Column, Flex, LayoutImage, Text } from '../../../../../common';
import { useCatalog } from '../../../../../hooks';
import { CatalogHeaderView } from '../../catalog-header/CatalogHeaderView';
import { CatalogAddOnBadgeWidgetView } from '../widgets/CatalogAddOnBadgeWidgetView';
import { CatalogItemGridWidgetView } from '../widgets/CatalogItemGridWidgetView';
import { CatalogLimitedItemWidgetView } from '../widgets/CatalogLimitedItemWidgetView';
import { CatalogPurchaseWidgetView } from '../widgets/CatalogPurchaseWidgetView';
import { CatalogSpinnerWidgetView } from '../widgets/CatalogSpinnerWidgetView';
import { CatalogTotalPriceWidget } from '../widgets/CatalogTotalPriceWidget';
import { CatalogViewProductWidgetView } from '../widgets/CatalogViewProductWidgetView';
import { CatalogLayoutProps } from './CatalogLayout.types';

export const CatalogLayoutDefaultView: FC<CatalogLayoutProps> = props =>
{
    const { page = null } = props;
    const { currentOffer = null, currentPage = null } = useCatalog();

    return (
        <>
            <Flex column={true} fullHeight={true}>
                <Column size={12} classNames={["mb-2 p-1"]}>
                    { GetConfigurationValue('catalog.headers') && <CatalogHeaderView imageUrl={ currentPage.localization.getImage(0) }/> }
                </Column>
                <Column center={ !currentOffer } size={ 12 } overflow="hidden">
                    { !currentOffer &&
                        <Flex gap={2} column={true} classNames={["mt-2"]} style={{ maxHeight: 200 }}>
                            { !!page.localization.getImage(1) &&
                                <LayoutImage style={{ maxHeight: 150 }} imageUrl={ page.localization.getImage(1) } /> }
                                <Text center dangerouslySetInnerHTML={ { __html: page.localization.getText(0) } } />
                        </Flex> }
                    { currentOffer &&
                        <>
                            <Flex center overflow="hidden" style={ { height: 200 } }>
                                { (currentOffer.product.productType !== ProductTypeEnum.BADGE) &&
                                    <>
                                        <CatalogViewProductWidgetView />
                                        <CatalogAddOnBadgeWidgetView className="bg-muted rounded bottom-1 end-1" />
                                    </> }
                                { (currentOffer.product.productType === ProductTypeEnum.BADGE) && <CatalogAddOnBadgeWidgetView className="scale-2" /> }
                            </Flex>
                        </> }
                </Column>
                <Column size={ 12 } overflow="hidden" classNames={["my-2 border border-muted rounded bg-gainsboro p-1"]}>
                    <CatalogItemGridWidgetView style={{ maxHeight: 170 }} />
                </Column>
                { currentOffer &&
                        <>
                            <Column gap={ 1 } classNames={["mt-auto"]}>
                                <CatalogLimitedItemWidgetView fullWidth />
                                <Flex justifyContent="between">
                                    <Column gap={ 1 }>
                                        <Text bold={true} grow truncate>{ currentOffer.localizationName }</Text>
                                        <CatalogSpinnerWidgetView />
                                    </Column>
                                    <CatalogTotalPriceWidget justifyContent="end" alignItems="end" />
                                </Flex>
                                <CatalogPurchaseWidgetView />
                            </Column>
                        </> }
            </Flex>
        </>
    );
};
