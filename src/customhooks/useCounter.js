import { useState } from "react";

export default function useCounter(iV) {
    const [count, setCount] = useState(iV)

    const increment = () => setCount(count + 1)
    const decrement = () => setCount(count - 1)
    const reset = () => setCount(iV)

    return [count, increment, decrement, reset]
}