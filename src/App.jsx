import { RouterProvider } from 'react-router-dom'
import './App.css'
import { CountProvider } from './context/CountContext/CountProvider'
import { myRouter } from './router/MyRouter'

function App() {

  return (
    <>
      <CountProvider>
        <RouterProvider router={myRouter}></RouterProvider>
      </CountProvider>
    </>
  )
}

export default App
