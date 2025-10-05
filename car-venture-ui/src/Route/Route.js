import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/MainLayout/MainLayout';
import Home from '../components/Home/home';
import TestdriveDash from '../components/testdriveDash/testdriveDash';
import Login from '../components/Login&Signup/Login';
import Registration from '../components/Login&Signup/Registration';
import AdminDashboard from '../components/AdminDashboard/adminDashboard';
import UserTransactions from '../components/transactions/userTransactions/userTransaction';
import AdminTransactions from '../components/transactions/adminTransactions/adminTransaction';
import UserDashboard from '../components/UserDashboard/userDashboard';
import SellForm from '../components/UserDashboard/SellForm';
import UserProfile from '../components/Profile/UserProfile';
import ProtectedRoute from '../components/ProtectedRoutes/ProtectedRoutes';
import MyCars from '../components/MyCars/MyCars';

import AdminTestDrivePanel from '../components/AdminDashboard/testDrive/adminTestdrivepanel';


const AppRouter = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path : 'login',
        Component : Login
      },
      {
        path : 'registration',
        Component : Registration
      },
      {
        path: 'userdashboard',
        Component: UserDashboard,
      },
      {
        Component: ProtectedRoute,
        children: [
          {
            path: 'sell',
            Component: SellForm,
          },
          {
            path: 'admindashboard',
            Component: AdminDashboard,
          },
          {
            path: 'admintestdrives',
            Component: AdminTestDrivePanel,
          },          
          {
            path: 'usertransactions',
            Component: UserTransactions,
          },
          {
            path : 'admintransactions',
            Component : AdminTransactions,
          },
          {
            path: 'profile',
            Component: UserProfile,
          },
          {
            path: 'testdrive',
            Component: TestdriveDash,
          },
          {
            path: 'mycars',
            Component: MyCars,
          },
        ]
      },

    ],
  },
]);

export default AppRouter;
