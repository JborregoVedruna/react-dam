import { useContext} from "react"
import { CountContext } from "../context/CountContext/CountContext"

export default function ContadorGlobal() {
    const {count, setCount} = useContext(CountContext)

    return(
        <div style={{border: "solid 1px black"}}>
            <button onClick={() => setCount(count - 1)}> - </button>
            <span> Valor: {count} </span>
            <button onClick={() => setCount(count + 1)}> + </button>
        </div>
    )
}