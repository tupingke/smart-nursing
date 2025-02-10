import React, { useState, useEffect } from 'react';
import leftIcon from "@/assets/icons/left-icon0.svg";
import { useMatches } from 'react-router-dom';
import { Menu } from 'antd';
import { AppstoreOutlined, HomeOutlined ,TeamOutlined} from '@ant-design/icons';

const menuList = [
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
      { key: '/elder/edit', label: '修改老人信息', }
    ]
  },
  {
    key: '/family1',
    label: '老人家庭信息',
    icon: <TeamOutlined />,
    children: [
      { key: '/family', label: '老人家庭信息', },
      { key: '/family/edit', label: '修改家庭信息', }
    ]
  }
];

export default function LeftMenu() {

  const [openKey, setOpenKey] = useState(['/account1'])
  const [selectKey, setSelectKey] = useState(['/home'])
  const toPage = (e) => {
    location.href = '/#' + e.key;
  };

  const openChage = (data) => {
    setOpenKey(data)
  };
  const matches = useMatches();

  useEffect(() => {
    let key = matches[0].data.key;
    setOpenKey([key])
    let currentKey = matches[matches.length - 1].data.key;
    setSelectKey(currentKey);
  }, [matches])

  return (
    <div>
      <div className='flex text-[#fff] text-[20px] justify-center items-center mb-[12px]'>
        <img src={leftIcon} alt="" className='w-[25px] h-[25px]' />
        <span>智慧养老院</span>
      </div>
      <Menu
        onClick={toPage}
        onOpenChange={openChage}
        openKeys={openKey}
        selectedKeys={selectKey}
        theme='dark'
        className='my-left-menu-item'
        defaultSelectedKeys={['/young']}
        mode="inline"
        items={menuList}
      />
    </div>
  )
}
