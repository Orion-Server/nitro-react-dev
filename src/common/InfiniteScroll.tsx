import {useVirtualizer, defaultRangeExtractor} from '@tanstack/react-virtual';
import React, {FC, Fragment, ReactElement, useEffect, useRef, useState} from 'react';
import {Base} from './Base';
import {BaseProps} from "./Base";
import {FlexProps} from "common/Flex";
import {Flex} from "common/Flex";

import {VirtuosoGrid} from "react-virtuoso";
import {classNames} from "common/classNames";

interface InfiniteScrollProps<T = any> extends FlexProps {
    rows: T[];
    overscan?: number;
    scrollToBottom?: boolean;
    rowRender: (row: T) => ReactElement;
    fit?: boolean;
}

export const InfiniteScroll: FC<InfiniteScrollProps> = props => {
    const {rows = [], rowRender, ...rest} = props;
    const [isScrolling, setIsScrolling] = useState(false);
    const virtuoso = useRef(null);

    function itemContent(index: number, data: object, {isScrolling}: { isScrolling: boolean }) {
        // if (isScrolling && !viewedItems.includes(index)) {
        //     return skeleton;
        // }
        // if (!viewedItems.includes(index)) viewedItems.push(index);

        return rowRender(data);
    }

    useEffect(() => {
        if (!virtuoso.current) return;

        console.debug(virtuoso.current);

        const options ={
            index: rows.length,
            align: 'end'
        };

        console.debug(options)

        virtuoso.current.scrollToIndex(options);

        setTimeout(() => {
            console.debug('calling again');
            virtuoso.current.scrollToIndex(options);
        }, 10);
    }, [virtuoso, virtuoso?.current]);

    return <VirtuosoGrid
        ref={virtuoso}
        data={rows}
        itemContent={itemContent}
        context={{isScrolling}}
        isScrolling={setIsScrolling}
        itemClassName={classNames('a')}
        listClassName={'b'}
        style={{flexGrow: 2, height: '100%'}}
    />;

    // return (
    //     <Flex fit={fit} innerRef={ elementRef } position="relative" overflow="auto" {...rest}>
    //         { (paddingTop > 0) &&
    //             <div
    //                 style={ { minHeight: `${ paddingTop }px` } } /> }
    //         { virtualItems.map(item =>
    //         {
    //             const row = rows[item.index];
    //
    //             if (!row) return (
    //                 <Fragment
    //                     key={ item.key } />
    //             );
    //
    //             return (
    //                 <div
    //                     key={ item.key }
    //                     data-index={ item.index }
    //                     style={item.index === 0? {marginTop: "auto"} : {}}
    //                     // ref={ item.measureRef }
    //                 >
    //                     { rowRender(row) }
    //                 </div>
    //             )
    //         }) }
    //         { (paddingBottom > 0) &&
    //             <div
    //                 style={ { minHeight: `${ paddingBottom }px` } } /> }
    //     </Flex>
    // );
}
