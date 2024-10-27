import { FC, useMemo } from 'react';
import { Flex, FlexProps } from '../..';

interface NitroCardTabsProps extends FlexProps
{
    fullStretch?: boolean
    subClassName?: string;
}
export const NitroCardTabsView: FC<NitroCardTabsProps> = props =>
{
    const { fullStretch = false, justifyContent = 'center', gap = 1, classNames = [], children = null,subClassName = '', ...rest } = props;

    const getClassNames = useMemo(() =>
    {
        const newClassNames: string[] = [ 'container-fluid', 'nitro-card-tabs', 'position-relative', 'w-100' ];

        if(classNames.length) newClassNames.push(...classNames);

        return newClassNames;
    }, [ classNames ]);

    return (
        <Flex classNames={ getClassNames } { ...rest }>
            <ul className={ 'nav nav-tabs border-0 ' + subClassName }>
                { children }
            </ul>
        </Flex>
    );
}
