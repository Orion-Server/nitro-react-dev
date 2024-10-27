import { FC, KeyboardEvent, useEffect, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { INavigatorSearchFilter, LocalizeText, SearchFilterOptions } from '../../../../api';
import { Button, Flex } from '../../../../common';
import { useNavigator } from '../../../../hooks';
import {Select} from "common/Select";
import {ChangeEvent} from "react";
import {Base} from "../../../../common";
import {FaTimes} from "react-icons/fa";

export interface NavigatorSearchViewProps
{
    sendSearch: (searchValue: string, contextCode: string) => void;
}

export const NavigatorSearchView: FC<NavigatorSearchViewProps> = props =>
{
    const { sendSearch = null } = props;
    const [ searchFilterIndex, setSearchFilterIndex ] = useState(0);
    const [ searchValue, setSearchValue ] = useState('');
    const { topLevelContext = null, searchResult = null } = useNavigator();

    const processSearch = () =>
    {
        if(!topLevelContext) return;

        let searchFilter = SearchFilterOptions[searchFilterIndex];

        if(!searchFilter) searchFilter = SearchFilterOptions[0];

        const searchQuery = ((searchFilter.query ? (searchFilter.query + ':') : '') + searchValue);

        sendSearch((searchQuery || ''), topLevelContext.code);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) =>
    {
        if(event.key !== 'Enter') return;

        processSearch();
    };

    useEffect(() =>
    {
        if(!searchResult) return;

        const split = searchResult.data.split(':');

        let filter: INavigatorSearchFilter = null;
        let value: string = '';

        if(split.length >= 2)
        {
            const [ query, ...rest ] = split;

            filter = SearchFilterOptions.find(option => (option.query === query));
            value = rest.join(':');
        }
        else
        {
            value = searchResult.data;
        }

        if(!filter) filter = SearchFilterOptions[0];

        setSearchFilterIndex(SearchFilterOptions.findIndex(option => (option === filter)));
        setSearchValue(value);
    }, [ searchResult ]);

    return (
        <Flex fullWidth gap={3}>
            <Flex shrink>
                <Select className="form-select form-select-sm" value={searchFilterIndex} style={{width: '116px'}}
                        onChange={event => setSearchFilterIndex(parseInt((event as ChangeEvent<HTMLSelectElement>).target.value))}>
                    {SearchFilterOptions.map((filter, index) => {
                        return <option key={index}
                                       value={index}>{LocalizeText('navigator.filter.' + filter.name)}</option>;
                    })}
                </Select>
            </Flex>
            <Flex gap={1} className={'navigator-search-input-wrapper'}>
                <Flex fullWidth alignItems="center" position="relative">
                    <input type="text" className="navigator-search-input form-control form-control-sm"
                           placeholder={LocalizeText('navigator.filter.input.placeholder')} value={searchValue}
                           onChange={event => setSearchValue(event.target.value)}
                           onKeyDown={event => handleKeyDown(event)}/>
                </Flex>
                <Flex className={'navigator-search-input-button'} alignItems="center" justifyContent="center">
                    {(!searchValue || !searchValue.length) &&
                        <Base className="icon icon-pen">
                        </Base>}
                    {searchValue && !!searchValue.length &&
                        <FaTimes className="cursor-pointer fa-icon" color={"#333333"}
                                 onClick={event => setSearchValue('')}/>}
                </Flex>
            </Flex>
        </Flex>
    );
};
