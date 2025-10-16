import { useState } from 'react';

export const useCounter = (initialValue = 0, maxCount = 10) => {
    const [count, setCount] = useState(initialValue);

    const increment = () => {
        if (count < maxCount) {
            setCount(count + 1);
        }
    };

    const decrement = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    const reset = () => {
        setCount(initialValue);
    };

    return {
        count,
        increment,
        decrement,
        reset,
        maxCount,
        isAtMax: count === maxCount,
        isAtMin: count === 0,
    };
};