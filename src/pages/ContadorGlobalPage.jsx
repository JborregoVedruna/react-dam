import { useParams } from "react-router-dom";
import ContadorGlobal from "../components/ContadorGlobal";

export default function ContadorGlobalPage() {
    const {id} = useParams();

    return(
        <div>
            <h2>Este es el contador con id: {id} </h2>
            <ContadorGlobal></ContadorGlobal>
        </div>
    )
}