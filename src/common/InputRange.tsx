import ReactSlider from "react-slider";
import {FC} from "react";
import {Flex} from "common/Flex";
import {FaCaretLeft} from "react-icons/fa";
import {FaCaretRight} from "react-icons/fa";

export interface InputRangeProps {
    min: number;
    max: number;
    step?: number;
    value: number;
    onChange: (value: number) => void;
}

export const InputRange: FC<InputRangeProps> = props => {
    const {min, max, step = 1, value, onChange} = props;

    const decrement = () => {
        if (value - step > min) {
            onChange(value - step);
        } else {
            onChange(min);
        }
    }

    const increment = () => {
        if (value + step < max) {
            onChange(value + step);
        } else {
            onChange(max);
        }
    }

    return (
        <Flex gap={2} justifyContent={'center'} alignItems={'center'}>
            <div className={"wired-button left"} onClick={decrement}> <FaCaretLeft /></div>
            <ReactSlider
            className={'nitro-slider'}
            min={min}
            step={step}
            max={max}
            value={value}
            onChange={event => onChange(event)}/>
            <div className={"wired-button right"} onClick={increment}><FaCaretRight /></div>
        </Flex>)
}
