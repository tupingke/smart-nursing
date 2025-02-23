import { React, useState, useEffect } from 'react';
import { Dropdown } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ClockCircleOutlined } from '@ant-design/icons';
import { useDispatch } from "react-redux";
import { setLogout } from '@/store/feature/userSlice';

export default function TopMenu() {

  const dispatch = useDispatch();

  const navigate = useNavigate();
  const [dateTime, setDateTime] = useState({
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
  });

  const dropDownItem = [
    { key: '/login', label: '退出登录' },
    { key: '/staff/center', label: '个人中心' },
  ];

  const clickDownMenu = (e) => {
    setTimeout(() => {
      navigate(e.key);
    }, 1000);
    if (e.key == '/login') {
      localStorage.clear();
      setTimeout(() => {
        dispatch(setLogout());
      }, 1000);
    }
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
        <div className='h-[30px] leading-[30px] text-[16px]' color="#012342">
          当前时间：{dateTime.date} {dateTime.time}&nbsp;&nbsp;<ClockCircleOutlined />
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
