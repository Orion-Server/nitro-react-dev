import ReactSlider from "react-slider";
import {FC} from "react";
import {Flex} from "common/Flex";
import {FaCaretLeft} from "react-icons/fa";
import {FaCaretRight} from "react-icons/fa";

export interface InputRangeProps {
    min: number;
    max: number;
    value: number;
    onChange: (value: number) => void;
}

export const InputRange: FC<InputRangeProps> = props => {
    const {min, max, value, onChange} = props;

    const decrement = () => {
        if (value > min) {
            onChange(value - 1);
        }
    }

    const increment = () => {
        if (value < max) {
            onChange(value + 1);
        }
    }

    return (
        <Flex gap={2}>
            <div className={"wired-button left"} onClick={decrement}> <FaCaretLeft /></div>
            <ReactSlider
            className={'nitro-slider'}
            min={min}
            max={max}
            value={value}
            onChange={event => onChange(event)}/>
            <div className={"wired-button right"} onClick={increment}><FaCaretRight /></div>
        </Flex>)
}
