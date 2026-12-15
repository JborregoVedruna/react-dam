import useCounter from "../customhooks/useCounter"

export default function ContadorCustom({initialValue=0}) {
    const [count, increment, decrement, reset] = useCounter(initialValue)

    return(
        <div style={{border: "solid 1px black"}}>
            <button onClick={() => decrement()}> - </button>
            <span> Valor: {count} </span>
            <button onClick={() => increment()}> + </button>
            <button onClick={() => reset()}> reset </button>
        </div>
    )
}