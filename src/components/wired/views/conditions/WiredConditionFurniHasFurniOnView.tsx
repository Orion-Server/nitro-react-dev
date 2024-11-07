import {FC, useEffect, useState} from 'react';
import {LocalizeText, WiredFurniType} from '../../../../api';
import {Column, Flex, Text} from '../../../../common';
import {useWired} from '../../../../hooks';
import {WiredConditionBaseView} from './WiredConditionBaseView';

export const WiredConditionFurniHasFurniOnView: FC<{ negative?: boolean }> = props => {
    const [requireAll, setRequireAll] = useState(-1);
    const {trigger = null, setIntParams = null} = useWired();

    const save = () => setIntParams([requireAll]);

    useEffect(() => {
        setRequireAll((trigger.intData.length > 0) ? trigger.intData[0] : 0);
    }, [trigger]);

    return (
        <WiredConditionBaseView requiresFurni={WiredFurniType.STUFF_SELECTION_OPTION_BY_ID} hasSpecialInput={true}
                                save={save} advancedSettings={{titles: ['Selecione a fonte do mobi:']}}>
            <Column gap={1}>
                <Text variant='default' bold>{LocalizeText('wiredfurni.params.requireall')}</Text>
                {[0, 1].map(value => {
                    return (
                        <label key={value}>
                            <Flex alignItems="center" gap={1} key={value} className={'dynamic-input'}>
                                <input type="radio" name="requireAll" id={`requireAll${value}`}
                                       checked={(requireAll === value)} onChange={event => setRequireAll(value)}/>
                                <div className={'checkmark'}/>
                                <Text variant='default'>{LocalizeText('wiredfurni.params.requireall.' + value)}</Text>
                            </Flex>
                        </label>
                    );
                })}
            </Column>
        </WiredConditionBaseView>
    );
};
