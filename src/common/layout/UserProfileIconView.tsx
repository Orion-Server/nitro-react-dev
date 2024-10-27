import { FC, useMemo, useState } from 'react';
import { GetUserProfile } from '../../api';
import { Base, BaseProps } from '../Base';
import { Flex } from '../Flex';
import { Text } from '../Text';
import {ColorVariantType} from "common/types";

export interface UserProfileIconViewProps extends BaseProps<HTMLDivElement>
{
    userId?: number;
    userName?: string;
    userNameVariant?: ColorVariantType;
}

export const UserProfileIconView: FC<UserProfileIconViewProps> = props =>
{
    const { userId = 0, userName = null, userNameVariant = 'white', classNames = [], pointer = true, children = null, ...rest } = props;
    const [hovered, setHovered] = useState(false);

    const getClassNames = useMemo(() =>
    {
        const newClassNames: string[] = [ 'nitro-friends-spritesheet', 'icon-profile-sm' ];

        if(hovered) newClassNames.push('hover');

        if(classNames.length) newClassNames.push(...classNames);

        return newClassNames;
    }, [ classNames, hovered ]);

    return (
        <Flex pointer={ pointer } onClick={ event => GetUserProfile(userId) } gap={1} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} alignItems='center'>
            <Base classNames={ getClassNames } { ... rest }>
                { children }
            </Base>
            <Text variant={userNameVariant} style={{ lineHeight: 'normal' }}>{userName}</Text>
        </Flex>
    );
};
