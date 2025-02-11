import { createHashRouter, Navigate } from 'react-router-dom';

import Login from '@/page/login';
import Layout from '@/page/layout';
import Error from '@/page/error';
import Family from '@/page/family/account';
import ElderData from '@/page/elderData/elder';
import FamilyEdit from '@/page/family/edit';
import Home from '@/page/home';
import EditElder from '@/page/elderData/editElder';
import Staff from '@/page/staffs/staff';
import Center from '@/page/staffs/center';
import EditStaff from '@/page/staffs/edit';
import ElderRequirements from '@/page/elderData/elderRequire';



const adminRoutes = [
    {
        path: '/elder',
        loader: () => ({ title: '老人信息', key: '/elder1' }),
        element: <Layout />,
        children: [
            {
                loader: () => ({ title: '老人信息', key: '/elder' }),
                index: true,
                element: <ElderData />
            },
            {
                path: '/elder/requirements',
                loader: () => ({ title: '老人需求信息', key: '/elder/requirements' }),
                element: <ElderRequirements />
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
        loader: () => ({ title: '老人家人信息', key: '/family1' }),
        element: <Layout />,
        children: [
            {
                loader: () => ({ title: '老人家人信息', key: '/family' }),
                index: true,
                element: <Family />
            },
            {
                path: '/family/edit',
                loader: () => ({ title: '修改老人家庭信息', key: '/family/edit' }),
                element: <FamilyEdit />
            },
        ]
    },
    {
        path: '/staff',
        loader: () => ({ title: '职工信息', key: '/staff1' }),
        element: <Layout />,
        children: [
            {
                loader: () => ({ title: '职工信息', key: '/staff' }),
                index: true,
                element: <Staff />
            },
            {
                path: '/staff/edit',
                loader: () => ({ title: '修改职工信息', key: '/staff/edit' }),
                element: <EditStaff />
            },
            {
                path: '/staff/center',
                loader: () => ({ title: '个人中心', key: '/staff/center' }),
                element: <Center />
            }
        ]
    },
]

export const routes = [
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
    ...adminRoutes,
];

const router = createHashRouter(routes);
export default router;