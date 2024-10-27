import {FC} from 'react';
import {FaPlus} from 'react-icons/fa';
import {IPurchasableOffer} from '../../../../../api';
import {Flex, LayoutCurrencyIcon, Text} from '../../../../../common';
import {useCatalog} from '../../../../../hooks';

interface CatalogPriceDisplayWidgetViewProps {
    offer: IPurchasableOffer;
    separator?: boolean;
    vertical?: boolean;
}

export const CatalogPriceDisplayWidgetView: FC<CatalogPriceDisplayWidgetViewProps> = props => {
    const {offer = null, separator = true, vertical = false} = props;
    const {purchaseOptions = null} = useCatalog();
    const {quantity = 1} = purchaseOptions;

    if (!offer) return null;

    return (
        <Flex justifyContent={'center'} alignItems={'end'} column={vertical}>
            {(offer.priceInCredits > 0) &&
                <Flex alignItems="center" justifyContent={'end'} style={{gap: '2px'}}>
                    <Text bold>{(offer.priceInCredits * quantity)}</Text>
                    <LayoutCurrencyIcon type={-1}/>
                </Flex>}

            {(offer.priceInActivityPoints > 0) &&
                <Flex alignItems="center" justifyContent={'end'} style={{gap: '4px'}}>
                    {separator && (offer.priceInCredits > 0) &&
                        <FaPlus style={{width: '8px', aspectRatio: '1/1', paddingLeft: "2px"}} size="xs" color="black"
                                className="fa-icon"/>}
                    <Flex alignItems="center" justifyContent={'end'} style={{gap: '2px'}}>
                        <Text bold>{(offer.priceInActivityPoints * quantity)}</Text>
                        <LayoutCurrencyIcon type={offer.activityPointType}/>
                    </Flex>
                </Flex>}
        </Flex>
    );
};
