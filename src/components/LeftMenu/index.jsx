import React, { useState, useEffect } from 'react';
import leftIcon from "@/assets/icons/left-icon0.svg";
import { useMatches ,useNavigate} from 'react-router-dom';
import { Menu } from 'antd';
import { menuList } from './menu';

export default function LeftMenu() {

  const navigate = useNavigate();

  const [openKey, setOpenKey] = useState(['/account1']);
  const [selectKey, setSelectKey] = useState(['/home']);
  const toPage = (e) => {
    navigate(e.key);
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
    <div className='mt-[24px]'>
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
