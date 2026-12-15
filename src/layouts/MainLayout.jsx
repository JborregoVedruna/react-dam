import { Link, Outlet } from "react-router-dom";

export default function MainLayout() {
    return(
        <>
        <header> 
            <span>
                <Link to="/">MyApp</Link>
            </span>
            <nav>
                <Link to="/react-dam/contador">Contador</Link>
                <Link to="/react-dam/rickymorty">RickYMorty</Link>
                <Link to="/react-dam/contadorGlobal/1">Contador Global 1</Link>
                <Link to="/react-dam/contadorGlobal/2">Contador Global 2</Link>
                <Link to="/react-dam/contadorcustom">Contador Custom</Link>
            </nav>
        </header>
        <main>
            <Outlet/>
        </main>
        <footer>
            <p>Derechos reservados..</p>
        </footer>
        </>
    )
}