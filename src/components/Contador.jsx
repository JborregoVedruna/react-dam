import { useState } from "react"

export default function Contador({children, withDec = false, initialValue=0}) {
    const [count, setCount] = useState(initialValue)

    const color = count%2 == 0 ? "green" : "red"

    return(
        <div style={{border: "solid 1px black"}}>
            {children}
            {
                (withDec) ? 
                (<button onClick={() => setCount(count - 1)}> - </button>) 
                : 
                (<></>)
            }
            <span style={{color}}> Valor: {count} </span>
            <button onClick={() => setCount(count + 1)}> + </button>
        </div>
    )
}