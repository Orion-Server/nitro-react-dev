import {FC, useEffect} from "react";
import {useWired} from "hooks";
import {Flex} from "common/Flex";
import {Text} from "common/Text";
import { ConditionDefinition } from '@orion/nitro-renderer';

export const MatchType = {
    ALL_OR_AT_LEAST_ONE_FURNI: ['Todos os mobis coincidem', 'Pelo menos um mobi coincide'],
    SOME_OR_NONE_FURNI_NOT: ['Nenhum dos mobis coincide', 'Algum dos mobis não coincide'],
    ALL_OR_AT_LEAST_ONE_USER: ['Todos os usuários coincidem', 'Pelo menos um usuário coincide'],
    SOME_OR_NONE_USER_NOT: ['Nenhum dos usuários coincide', 'Algum dos usuários não coincide'],
    ALL_OR_AT_LEAST_ONE_FURNI_HAS_USER: ['Todos os mobis tem usuários em cima', 'Pelo menos um mobi tem um usuário em cima'],
    ALL_OR_AT_LEAST_ONE_FURNI_HAS_NOT_USER: ['Todos os mobis estão sem usuários em cima', 'Pelo menos um mobi está sem usuário em cima'],
}

export interface WiredConditionMatchTypeSelectorProps {
    strings: string[],
}

export const WiredConditionMatchTypeSelector: FC<WiredConditionMatchTypeSelectorProps> = ({strings}) => {
    const {matchType = null, setMatchType = null, trigger = null} = useWired();

    useEffect(() => {
        setMatchType(trigger instanceof ConditionDefinition ? trigger.matchType : 0);
    }, [trigger]);

    return (
        <Flex column gap={1} style={{marginBottom: '6px'}}>
            <Text variant={'default'} bold>Condição de correspondência se:</Text>

            {strings.map((option, index) => (
                <label key={index} className={'cursor-pointer'}>
                    <Flex gap={2} alignItems={'center'} className={'dynamic-input'}>
                        <input type="radio" value={index} checked={matchType === index}
                               onChange={() => setMatchType(index)}/>
                        <div className="checkmark" />
                        <Text medium variant={'default'}>{option}</Text>
                    </Flex>
                </label>
            ))}

            <hr className="m-0 bg-dark"/>
        </Flex>
    );
}
