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
        loader: () => ({ title: '老人信息', key: '/young' }),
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
        loader: () => ({ title: '老人家庭信息', key: '/family1' }),
        element: <Layout />,
        children: [
            {
                loader: () => ({ title: '家庭信息详情', key: '/family' }),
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