import { CountContext } from "./CountContext"
import { useState } from "react"

//2. Crear el provider para proveer al contexto
export function CountProvider({children}) {

    const [count, setCount] = useState(0)

    return (
        <CountContext.Provider value={
                {
                    count, 
                    setCount
                }
            }>
                {children}
        </CountContext.Provider>
    )
}