import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Password } from './pages/Password';
import { Welcome } from './pages/Welcome';
import { Memories } from './pages/Memories';
import { Gift } from './pages/Gift';
import { Stars } from './pages/Stars';
import { Letter } from './pages/Letter';
import { Forever } from './pages/Forever';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/password" replace />,
      },
      {
        path: 'password',
        element: <Password />,
      },
      {
        path: 'welcome',
        element: <Welcome />,
      },
      {
        path: 'memories',
        element: <Memories />,
      },
      {
        path: 'gift',
        element: <Gift />,
      },
      {
        path: 'stars',
        element: <Stars />,
      },
      {
        path: 'letter',
        element: <Letter />,
      },
      {
        path: 'forever',
        element: <Forever />,
      },
      {
        path: '*',
        element: <Navigate to="/password" replace />,
      },
    ],
  },
]);
