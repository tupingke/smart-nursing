import { React, useState, useEffect } from 'react';
import { Dropdown, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ClockCircleOutlined } from '@ant-design/icons';
import { useDispatch } from "react-redux";
import { setLogout } from '@/store/feature/userSlice';
import { logout } from '@/api/login';

export default function TopMenu() {
  // 消息提示
  const [messageApi, messageApiHolder] = message.useMessage();
  const dispatch = useDispatch();
  const [avater, setAvater] = useState('空');

  const navigate = useNavigate();
  const [dateTime, setDateTime] = useState({
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
  });

  const dropDownItem = [
    { key: '/login', label: '退出登录' },
    { key: '/staff/center', label: '个人中心' },
  ];

  const clickDownMenu = async (e) => {
    if (e.key == '/login') {
      const res = await logout({ account: localStorage.getItem('account') });
      if (res.code == 200) {
        messageApi.open({
          type: 'success',
          content: '退出登录',
          onClose: () => {
            localStorage.clear();
            navigate('/login');
          }
        })
      }
      setTimeout(() => {
        dispatch(setLogout());
      }, 1000);
    } else {
      navigate('/staff/center');
    }
  };


  useEffect(() => {
    if (localStorage.getItem('name')) {
      let avater = localStorage.getItem('name').split('')[0]
      setAvater(avater);
    }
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
    <div className='w-full h-full flex justify-between items-center p-6 text-[#175678]'>
      {messageApiHolder}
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
            <span className='text-[#000] text-[24px]'>{avater}</span>
          </div>
        </Dropdown>
      </div>
    </div>
  )
}
