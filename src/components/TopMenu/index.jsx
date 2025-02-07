import { React, useState, useEffect } from 'react';
import { Dropdown } from 'antd';

export default function TopMenu() {

  const dropDownItem = [
    { key: '/login', label: '退出登录' },
    { key: '/', label: '个人中心' }
  ];

  return (
    <div className='w-full h-full flex justify-between items-center p-6 text-[#fff]'>
      <div>
        <span>欢迎登录！</span>
        <span>xxx</span>
      </div>
      <div>
        <Dropdown
          menu={{
            items: dropDownItem,
          }}
          trigger={['click']}
          placement="bottomLeft"
          arrow
        >
          <div className='w-[50px] h-[50px] flex justify-center items-center rounded-full bg-[yellow]'>
            <span className='text-[#000] text-[24px]'>U</span>
          </div>
        </Dropdown>
      </div>
    </div>
  )
}
