import { React, useState, useEffect } from 'react';
import { Dropdown } from 'antd';

export default function TopMenu() {

  const [dateTime, setDateTime] = useState({
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
  });

  const dropDownItem = [
    { key: '/login', label: '退出登录' },
    { key: '/', label: '个人中心' }
  ];

  const clickDownMenu = (e) => {
    location.href = '/#' + e.key;
  };


  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = new Date();
      setDateTime({
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className='w-full h-full flex justify-between items-center p-6 text-[#fff]'>
      <div>
        <div className='text-[#d1d0d0]'>
          当前时间:{dateTime.date} {dateTime.time}
        </div>
      </div>
      <div>
        <Dropdown
          menu={{
            items: dropDownItem,
            onClick: clickDownMenu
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
