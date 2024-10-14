import { FC, ReactNode, useEffect, useState } from 'react';
import { Transition } from 'react-transition-group';
import { getTransitionAnimationStyle } from './TransitionAnimationStyles';

interface TransitionAnimationProps
{
    type: string;
    inProp: boolean;
    timeout?: number;
    className?: string;
    children?: ReactNode;
}

export const TransitionAnimation: FC<TransitionAnimationProps> = props =>
{
    const { type = null, inProp = false, timeout = 300, className = null, children = null } = props;

    const [ isChildrenVisible, setChildrenVisible ] = useState(false);

    useEffect(() =>
    {
        let timeoutData: ReturnType<typeof setTimeout> = null;

        if(inProp)
        {
            setChildrenVisible(true);
        }
        else
        {
            timeoutData = setTimeout(() =>
            {
                setChildrenVisible(false);
                clearTimeout(timeout);
            }, timeout);
        }

        return () =>
        {
            if(timeoutData) clearTimeout(timeoutData);
        };
    }, [ inProp, timeout ]);

    return (
        <Transition in={ inProp } timeout={ timeout }>
            { state =>
            {
                const style = getTransitionAnimationStyle(type, state, timeout);
                console.log('state', { state, style });

                return (<div className={ (className ?? '') + ' animate__animated' } style={ { ...style } }>
                    { isChildrenVisible && children }
                </div>);
            } }
        </Transition>
    );
};
