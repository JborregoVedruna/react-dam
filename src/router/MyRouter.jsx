import { createBrowserRouter} from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Contador from '../components/Contador'
import ContadorCustom from '../components/ContadorCustom'
import RickYMortyList from '../components/RickYMortyList'
import ContadorGlobalPage from '../pages/ContadorGlobalPage';
import NotFoundPage from '../pages/NotFoundPage';

export const myRouter = createBrowserRouter([
  {
    path: '/react-dam/',
    basename: '/react-dam/',
    element: <MainLayout/>,
    children: [
      {
        index: true,
        element: <Home/>,
      },
      {
        path: 'contador',
        element: <Contador/>
      },
      {
        path: 'rickymorty',
        element: <RickYMortyList/>
      },
      {
        path: 'contadorglobal/:id',
        element: <ContadorGlobalPage/>,
      },
      {
        path: 'contadorcustom',
        element: <ContadorCustom/>
      }, 
      {
        path: '*',
        element: <NotFoundPage />
      }
    ],
  },
]);