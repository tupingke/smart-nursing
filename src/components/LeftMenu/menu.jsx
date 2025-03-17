import { AppstoreOutlined, HomeOutlined, TeamOutlined, FileDoneOutlined } from '@ant-design/icons';

export const adminMenuList = [
  {
    key: '/young',
    label: '首页',
    icon: <HomeOutlined />,
  },
  {
    key: '/elder1',
    label: '老人信息',
    icon: <AppstoreOutlined />,
    children: [
      { key: '/elder', label: '老人基本信息', },
      { key: '/elder/statistics', label: '老人状态统计', },
      { key: '/elder/requirements', label: '老人需求信息', },
      { key: '/elder/add_device', label: '设备绑定', },
      // { key: '/elder/add', label: '添加老人信息', }
    ]
  },
  {
    key: '/family1',
    label: '家属信息',
    icon: <TeamOutlined />,
    children: [
      { key: '/family', label: '家属信息', },
      // { key: '/family/add', label: '添加用户信息', }
    ]
  },
  {
    key: '/staff1',
    label: '职工信息',
    icon: <FileDoneOutlined />,
    children: [
      { key: '/staff', label: '职工信息', },
      // { key: '/staff/add', label: '添加职工信息', },
      { key: '/staff/center', label: '个人中心', }
    ]
  },
];


/**
 * 职工菜单
 */
export const staffMenuList = [
  {
    key: '/young',
    label: '首页',
    icon: <HomeOutlined />,
  },
  {
    key: '/elder1',
    label: '老人信息',
    icon: <AppstoreOutlined />,
    children: [
      { key: '/elder', label: '老人信息', },
      { key: '/elder/statistics', label: '老人状态统计', },
      { key: '/elder/requirements', label: '老人需求信息', },
    ]
  },
  {
    key: '/staff1',
    label: '我的信息',
    icon: <FileDoneOutlined />,
    children: [
      { key: '/staff/center', label: '个人中心', }
    ]
  },
];
