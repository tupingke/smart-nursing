import { AppstoreOutlined, HomeOutlined, TeamOutlined ,FileDoneOutlined} from '@ant-design/icons';

export const menuList = [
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
        { key: '/elder/requirements', label: '老人需求信息', },
        { key: '/elder/edit', label: '修改老人信息', }
      ]
    },
    {
      key: '/family1',
      label: '老人家人信息',
      icon: <TeamOutlined />,
      children: [
        { key: '/family', label: '老人家人信息', },
        { key: '/family/edit', label: '修改家庭信息', }
      ]
    },
    {
      key: '/staff1',
      label: '职工信息',
      icon: <FileDoneOutlined />,
      children: [
        { key: '/staff', label: '职工信息', },
        { key: '/staff/edit', label: '修改职工信息', },
        { key: '/staff/center', label: '个人中心', }
      ]
    },
  ];
  