import { useVirtualizer, defaultRangeExtractor } from '@tanstack/react-virtual';
import React, { FC, Fragment, ReactElement, useEffect, useRef, useState } from 'react';
import { Base } from './Base';
import {BaseProps} from "./Base";
import {FlexProps} from "common/Flex";
import {Flex} from "common/Flex";

interface InfiniteScrollProps<T = any> extends FlexProps
{
    rows: T[];
    overscan?: number;
    scrollToBottom?: boolean;
    rowRender: (row: T) => ReactElement;
    fit?: boolean;
}

export const InfiniteScroll: FC<InfiniteScrollProps> = props =>
{
    const { rows = [], overscan = 5, fit = true, scrollToBottom = false, rowRender = null, ...rest } = props;
    const [ scrollIndex, setScrollIndex ] = useState<number>(rows.length - 1);
    const elementRef = useRef<HTMLDivElement>(null);
    const rangeRef = React.useRef(null);

    const { getVirtualItems, getTotalSize, scrollToIndex: originalScrollToIndex = null } = useVirtualizer({
        getScrollElement: () => elementRef.current,
        count: rows.length,
        overscan,
        estimateSize: () => 35,
        rangeExtractor: React.useCallback((range) => {
            rangeRef.current = range;

            return defaultRangeExtractor(range);
        }, [])
    });

    const scrollToIndex = (index, ...args) => {
        originalScrollToIndex(index, ...args);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (!rangeRef.current) return;
                const { startIndex: start, endIndex: end } = rangeRef.current;

                if ([start, end].some(v => typeof v === "undefined")) return;

                const isVisible = index >= start && index <= end;

                if (!isVisible) {
                    scrollToIndex(index, ...args);
                }
            });
        });
    };

    const virtualItems = getVirtualItems() || [];
    const totalSize = getTotalSize() || 0;

    const paddingTop = (virtualItems.length > 0) ? (virtualItems?.[0]?.start || 0) : 0
    const paddingBottom = (virtualItems.length > 0) ? (totalSize - (virtualItems?.[virtualItems.length - 1]?.end || 0)) : 0;

    useEffect(() =>
    {
        if(!scrollToBottom) {
            return;
        };

        scrollToIndex(scrollIndex, {
            align: "end"
        });
    }, [ ]);

    return (
        <Flex fit={fit} innerRef={ elementRef } position="relative" overflow="auto" {...rest}>
            { (paddingTop > 0) &&
                <div
                    style={ { minHeight: `${ paddingTop }px` } } /> }
            { virtualItems.map(item =>
            {
                const row = rows[item.index];

                if (!row) return (
                    <Fragment
                        key={ item.key } />
                );

                return (
                    <div
                        key={ item.key }
                        data-index={ item.index }
                        style={item.index === 0? {marginTop: "auto"} : {}}
                        // ref={ item.measureRef }
                    >
                        { rowRender(row) }
                    </div>
                )
            }) }
            { (paddingBottom > 0) &&
                <div
                    style={ { minHeight: `${ paddingBottom }px` } } /> }
        </Flex>
    );
}
