import { createHashRouter, Navigate } from 'react-router-dom';

import Login from '@/page/login';
import Layout from '@/page/layout';
import Error from '@/page/error';
import Family from '@/page/family/account';
import ElderData from '@/page/elderData';
import FamilyEdit from '@/page/family/edit';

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
                element: <ElderData />
            }
        ]
    },
    {
        path: '/family',
        loader: () => ({ title: '家庭信息', key: '/family' }),
        element: <Layout />,
        children: [
            {
                loader: () => ({ title: '家庭信息', key: '/family' }),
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