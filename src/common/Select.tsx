import {FC, useMemo} from 'react';
import {Flex, FlexProps} from './Flex';
import {BaseProps} from "common/Base";

export interface SelectProps extends BaseProps<HTMLSelectElement> {
    value?: string | number;
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const Select: FC<SelectProps> = props => {
    const {classNames = [], ...rest} = props;

    const getClassNames = useMemo(() => {
        const newClassNames: string[] = ['form-select cursor-pointer'];

        if (classNames.length) newClassNames.push(...classNames);

        return newClassNames;
    }, [classNames]);

    return <Flex className={'form-select-wrapper'}>
        <select className={getClassNames.join(' ')} {...rest} />
        <Flex className={'form-dropdown-button'}/>
    </Flex>
};
