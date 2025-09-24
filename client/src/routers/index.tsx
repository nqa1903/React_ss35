import { createBrowserRouter } from 'react-router-dom';
import Counter from '../components/Counter';
import ThemeToggle from '../components/ThemeToggle';
import DataView from '../components/DataView';
import SidebarMenu from '../components/SidebarMenu';
import LanguageSwitcher from '../components/LanguageSwitcher';
import FavoritesUserList from '../components/FavoritesUserList';
import Home from '../components/Home';
import Login from '../components/Login';

const routers = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/login',
    element: <Login  />
  },
  {
    path: '/counter',
    element: <Counter />
  },
  {
    path: '/theme',
    element: <ThemeToggle />
  },
  {
    path: '/view',
    element: <DataView />
  },
  {
    path: '/sidebar',
    element: <SidebarMenu />
  },
  {
    path: '/language',
    element: <LanguageSwitcher />
  },
  {
    path: '/list-user',
    element: <FavoritesUserList />
  }
]);

export default routers;
