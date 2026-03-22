import LandingPage from './pages/LandingPage';
import FormPage from './pages/FormPage';
import ConfirmationPage from './pages/ConfirmationPage';
import LoginPage from './pages/LoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import SubmissionDetailPage from './pages/SubmissionDetailPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Landing',
    path: '/',
    element: <LandingPage />,
    visible: false,
  },
  {
    name: 'Form',
    path: '/form',
    element: <FormPage />,
    visible: false,
  },
  {
    name: 'Confirmation',
    path: '/confirmation',
    element: <ConfirmationPage />,
    visible: false,
  },
  {
    name: 'Login',
    path: '/login',
    element: <LoginPage />,
    visible: false,
  },
  {
    name: 'Admin Dashboard',
    path: '/admin',
    element: <AdminDashboardPage />,
    visible: false,
  },
  {
    name: 'Submission Detail',
    path: '/admin/submissions/:id',
    element: <SubmissionDetailPage />,
    visible: false,
  },
];

export default routes;
