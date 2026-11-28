import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import Layout from './Layout';
import Home from './Home';
import Register from './Register';
import Quiz from './Quiz';
import Universities from './Universities';
import Favorites from './Favorites';
import Profile from './Profile';
import AdminPanel from './AdminPanel';
import { useUser } from './UserContext';
import './App.css';

// Guard for normal users only
function UserRoute({ children }) {
  const { isAuth, isAdmin } = useUser();
  if (!isAuth) return <Navigate to="/register" />;
  if (isAdmin) return <Navigate to="/admin" />;
  return children;
}

// Guard for admin only
function AdminRoute({ children }) {
  const { isAuth, isAdmin } = useUser();
  if (!isAuth) return <Navigate to="/register" />;
  if (!isAdmin) return <Navigate to="/" />;
  return children;
}

// Guard for quiz -> dashboard flow
function DashboardRoute({ children }) {
  const { isAuth, isAdmin, user } = useUser();
  if (!isAuth) return <Navigate to="/register" />;
  if (isAdmin) return <Navigate to="/admin" />;
  if (!user) return <Navigate to="/quiz" />;
  return children;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'register', element: <Register /> },
      {
        path: 'quiz',
        element: <UserRoute><Quiz /></UserRoute>,
      },
      {
        path: 'dashboard',
        element: <DashboardRoute><Universities /></DashboardRoute>,
      },
      {
        path: 'favorites',
        element: <UserRoute><Favorites /></UserRoute>,
      },
      {
        path: 'profile',
        element: <UserRoute><Profile /></UserRoute>,
      },
      {
        path: 'admin',
        element: <AdminRoute><AdminPanel /></AdminRoute>,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}