import { FC } from 'react';
import { LocalizeText } from '../../../api';
import { Column, Text } from '../../../common';
import { useWired } from '../../../hooks';

export const WiredFurniSelectorView: FC<{}> = props =>
{
    const { trigger = null, furniIds = [] } = useWired();

    return (
        <Column gap={1}>
            <hr className="m-0 bg-dark"/>
            <Text variant={'default'}
                  bold>{LocalizeText('wiredfurni.pickfurnis.caption', ['count', 'limit'], [furniIds.length.toString(), trigger.maximumItemSelectionCount.toString()])}</Text>
            <Text medium variant={'default'}>{LocalizeText('wiredfurni.pickfurnis.desc')}</Text>
        </Column>
    );
};
