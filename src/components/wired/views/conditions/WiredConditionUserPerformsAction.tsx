import {FC, useEffect, useState} from 'react';
import {WiredFurniType} from '../../../../api';
import {Column, Flex, Text} from '../../../../common';
import {useWired} from '../../../../hooks';
import {WiredConditionBaseView} from './WiredConditionBaseView';
import {MatchType} from "common/WiredConditionMatchTypeSelector";

const actions: { value: number, name: string }[] = [
    {
        value: 1,
        name: 'Acenar',
    },
    {
        value: 2,
        name: 'Mandar um beijo',
    },
    {
        value: 3,
        name: 'Rir',
    },
    {
        value: 4,
        name: 'Curti!',
    },
    {
        value: 5,
        name: 'Desperto',
    },
    {
        value: 6,
        name: 'Inativo',
    },
    {
        value: 7,
        name: 'Sentar',
    },
    {
        value: 8,
        name: 'Levantar',
    },
    {
        value: 9,
        name: 'Deitar',
    },
    {
        value: 10,
        name: 'Sinais',
    },
    {
        value: 11,
        name: 'Dançar',
    }
];

const filterSignalActions: { value: number, name: string }[] = [
    {
        value: 1,
        name: '1',
    },
    {
        value: 2,
        name: '2',
    },
    {
        value: 3,
        name: '3',
    },
    {
        value: 4,
        name: '4',
    },
    {
        value: 5,
        name: '5',
    },
    {
        value: 6,
        name: '6',
    },
    {
        value: 7,
        name: '7',
    },
    {
        value: 8,
        name: '8',
    },
    {
        value: 9,
        name: '9',
    },
    {
        value: 10,
        name: '10',
    },
    {
        value: 11,
        name: '|',
    },
    {
        value: 12,
        name: 'ª',
    },
    {
        value: 13,
        name: '!'
    },
    {
        value: 14,
        name: 'Futebol'
    },
    {
        value: 15,
        name: ':)'
    },
    {
        value: 17,
        name: 'Cartão vermelho'
    },
    {
        value: 16,
        name: 'Cartão amarelo'
    }
];

const filterDanceActions: { value: number, name: string }[] = [
    {
        value: 1,
        name: 'Hap-hop',
    },
    {
        value: 2,
        name: 'Pogo Mogo',
    },
    {
        value: 3,
        name: 'Duck Funk'
    },
    {
        value: 4,
        name: 'The Rollie'
    }
]
export const WiredConditionUserPerformsAction: FC<{ negative?: boolean }> = props => {
    const [action, setAction] = useState(0);
    const [actionFilter, setActionFilter] = useState(0);
    const [filterByAction, setFilterByAction] = useState(false);
    const {trigger = null, setIntParams = null} = useWired();

    const save = () => setIntParams([
        action,
        ((action == 10 || action == 11) && filterByAction && actionFilter >= 0) ? actionFilter : 0
    ]);

    useEffect(() => {
        setAction((trigger.intData.length > 0) ? trigger.intData[0] : 0);
        setActionFilter((trigger.intData.length > 1) ? trigger.intData[1] : 0);
        setFilterByAction((trigger.intData.length > 1) && (trigger.intData[1] > 0));
    }, [trigger]);

    return (
        <WiredConditionBaseView advancedSettings={{titles: ['Selecione a fonte do usuário:']}}
                                requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_NONE} hasSpecialInput={true}
                                save={save}
                                matchTypeStrings={props.negative ? MatchType.SOME_OR_NONE_USER_NOT : MatchType.ALL_OR_AT_LEAST_ONE_USER}>
            <Column gap={1}>
                <Text variant='default' bold>Ação:</Text>
                <Flex gap={1}>
                    <select className="form-control" name="action" value={action}
                            onChange={event => setAction(Number(event.target.value))}>
                        {actions.length > 0 && actions.map(option =>
                            <option key={option.value} value={option.value}>{option.name}</option>
                        )}
                    </select>
                </Flex>
                {action === 10
                    && <>
                        <Text variant='default' bold>Sinais:</Text>
                        <label>
                            <Flex gap={1} className={'dynamic-input'}>
                                <input type="checkbox" checked={filterByAction}
                                       onChange={event => setFilterByAction(event.target.checked)}/>
                                <div className="checkmark"></div>
                                <Text variant='default'>Filtrar por sinal</Text>
                            </Flex>
                        </label>
                        <Flex gap={1}>
                            {!!filterByAction &&
                                <select className="form-control" name="actionFilter" value={actionFilter}
                                        onChange={event => setActionFilter(Number(event.target.value))}>
                                    {filterSignalActions.map(option =>
                                        <option key={option.value} value={option.value}>{option.name}</option>
                                    )}
                                </select>}
                        </Flex>
                    </>}
                {action === 11
                    && <>
                        <Text variant='default' bold>Danças:</Text>
                        <Flex gap={1}>
                            <input className="form-check-input" type="checkbox" checked={filterByAction}
                                   onChange={event => setFilterByAction(event.target.checked)}/>
                            <Text variant='default'>Filtrar por dança</Text>
                        </Flex>
                        <Flex gap={1}>
                            {!!filterByAction &&
                                <select className="form-control" name="actionFilter" value={actionFilter}
                                        onChange={event => setActionFilter(Number(event.target.value))}>
                                    {filterDanceActions.map(option =>
                                        <option key={option.value} value={option.value}>{option.name}</option>
                                    )}
                                </select>}
                        </Flex>
                    </>}
            </Column>
        </WiredConditionBaseView>
    );
};
