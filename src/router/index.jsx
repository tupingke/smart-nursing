import { createHashRouter, Navigate } from 'react-router-dom';
import { ProtectedRouteAdmin, ProtectedRoute } from './ProtectedRoute';

import Login from '@/page/login';
import Layout from '@/page/layout';
import Error from '@/page/error';
import Family from '@/page/family/account';
import ElderInformation from '@/page/elderData/elder';
import Home from '@/page/home';
import AddElder from '@/page/elderData/add';
import Staff from '@/page/staffs/staff';
import Center from '@/page/staffs/center';
import AddStaff from '@/page/staffs/add';
import ElderRequirements from '@/page/elderData/elderRequire';
import EditStaff from '@/page/staffs/edit';
import ElderData from '@/page/elderData/data';
import EddRequire from '@/page/elderData/elderRequire/addRequire';
import ElderStatistics from '@/page/elderData/statistics';
import AddDevice from '@/page/elderData/device/addDevice';
import Device from '@/page/elderData/device';

const adminRoutes = [
    {
        path: '/elder',
        loader: () => ({ title: '老人信息', key: '/elder1' }),
        element: <Layout />,
        children: [
            {
                loader: () => ({ title: '老人基本信息', key: '/elder' }),
                index: true,
                element: <ElderInformation />
            },
            {
                path: '/elder/data',
                loader: () => ({ title: '实时数据', key: '/elder' }),
                element: <ElderData />
            },
            {
                path: '/elder/statistics',
                loader: () => ({ title: '老人状态统计', key: '/elder/statistics' }),
                element: <ElderStatistics />
            },
            {
                path: '/elder/requirements',
                loader: () => ({ title: '老人需求信息', key: '/elder/requirements' }),
                element: <ElderRequirements />
            },
            {
                path: '/elder/add_msg',
                loader: () => ({ title: '添加/编辑老人需求信息', key: '/elder/add_msg' }),
                element: <EddRequire />
            },
            {
                path: '/elder/add',
                loader: () => ({ title: '添加/编辑老人信息', key: '/elder/add' }),
                element: <ProtectedRouteAdmin><AddElder /></ProtectedRouteAdmin>
            },
            {
                path: '/elder/device',
                loader: () => ({ title: '设备绑定', key: '/elder/device' }),
                element: <ProtectedRouteAdmin><Device /></ProtectedRouteAdmin>
            },
            {
                path: '/elder/addDevice',
                loader: () => ({ title: '新增/编辑设备绑定', key: '/elder/addDevice' }),
                element: <ProtectedRouteAdmin><AddDevice /></ProtectedRouteAdmin>
            },
        ]
    },
    {
        path: '/family',
        loader: () => ({ title: '家属信息', key: '/family1' }),
        element: <ProtectedRouteAdmin><Layout /></ProtectedRouteAdmin>,
        children: [
            {
                loader: () => ({ title: '家属信息', key: '/family' }),
                index: true,
                element: <Family />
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
                element: <ProtectedRouteAdmin><Staff /></ProtectedRouteAdmin>
            },
            {
                path: '/staff/add',
                loader: () => ({ title: '添加/编辑职工信息', key: '/staff/add' }),
                element: <ProtectedRouteAdmin><AddStaff /></ProtectedRouteAdmin>
            },
            // {
            //     path: '/staff/edit',
            //     loader: () => ({ title: '修改职工信息', key: '/staff/edit' }),
            //     element: <ProtectedRouteAdmin><EditStaff /></ProtectedRouteAdmin>
            // },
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
        element: <ProtectedRoute><Layout /></ProtectedRoute>,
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