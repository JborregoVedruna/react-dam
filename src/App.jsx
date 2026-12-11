import './App.css'
import Contador from './components/Contador'

function App() {

  return (
    <>
      <Contador>
        <h1>Este es mi primer contador</h1>
      </Contador>
      <Contador initialValue={47} withDec={true}>
        <h1>Este es mi segundo contador</h1>
      </Contador>
    </>
  )
}

export default App
