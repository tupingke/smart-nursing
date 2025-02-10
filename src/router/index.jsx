import { createHashRouter, Navigate } from 'react-router-dom';

import Login from '@/page/login';
import Layout from '@/page/layout';
import Error from '@/page/error';
import Family from '@/page/family/account';
import ElderData from '@/page/elderData/elder';
import FamilyEdit from '@/page/family/edit';
import Home from '@/page/home';
import EditElder from '@/page/elderData/editElder';

const routes = [
    {
        path: '*',
        element: <Error />
    },
    {
        path: '/',
        element: <Navigate to="/login" />,
    },
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '/young',
        loader: () => ({ title: '首页', key: '/young' }),
        element: <Layout />,
        children: [
            {
                loader: () => ({ key: '/young' }),
                index: true,
                element: <Home />
            }
        ]
    },
    {
        path: '/elder',
        loader: () => ({ title: '老人家庭信息', key: '/elder1' }),
        element: <Layout />,
        children: [
            {
                loader: () => ({ title: '老人家庭信息', key: '/elder' }),
                index: true,
                element: <ElderData />
            },
            {
                path: '/elder/edit',
                loader: () => ({ title: '修改老人信息', key: '/elder/edit' }),
                element: <EditElder />
            },
        ]
    },
    {
        path: '/family',
        loader: () => ({ title: '老人家庭信息', key: '/family1' }),
        element: <Layout />,
        children: [
            {
                loader: () => ({ title: '老人家庭信息', key: '/family' }),
                index: true,
                element: <Family />
            },
            {
                path: '/family/edit',
                loader: () => ({ title: '修改家庭信息', key: '/family/edit' }),
                element: <FamilyEdit />
            }
        ]
    },
];

const router = createHashRouter(routes);
export default router;