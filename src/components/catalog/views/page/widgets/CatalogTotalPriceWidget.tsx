import {FC} from 'react';
import {Column, ColumnProps, Flex, Text} from '../../../../../common';
import {useCatalog} from '../../../../../hooks';
import {CatalogPriceDisplayWidgetView} from './CatalogPriceDisplayWidgetView';

interface CatalogSimplePriceWidgetViewProps extends ColumnProps {

}

export const CatalogTotalPriceWidget: FC<CatalogSimplePriceWidgetViewProps> = props => {
    const {gap = 1, ...rest} = props;
    const {currentOffer = null} = useCatalog();

    return (
        <Column gap={gap} {...rest}>
            <Flex fullWidth gap={1} justifyContent={'between'} alignItems={'center'}>
                <Text variant={'dark'} style={{fontWeight: 200}}>Preço</Text>
                <CatalogPriceDisplayWidgetView offer={currentOffer}/>
            </Flex>
        </Column>
    );
};
