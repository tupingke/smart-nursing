import React, { useState, useEffect } from 'react';
import './index.scss';
import LeftMenu from '@/components/LeftMenu';
import TopMenu from '@/components/TopMenu';
import Content from '@/components/Content';
import { useMatches } from 'react-router-dom';
import Home from '@/page/home';
import { Alert } from 'antd';
import { logout } from '@/api/login';

export default function Layout() {

  const [url, setUrl] = useState('/young');
  const matchs = useMatches();
  const [message, setMessage] = useState('');  // 用来存储 WebSocket 消息
  const [isAlertVisible, setAlertVisible] = useState(false);  // 控制 Alert 显示
  const [status, setStatus] = useState(1);

  // 连接 WebSocket
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8081/ws');  // 请替换为你的 WebSocket 地址

    ws.onopen = () => {
      console.log('WebSocket 连接成功');
    };

    ws.onmessage = (event) => {
      console.log('收到服务器消息:', event.data);
      setMessage(event.data);
      if (event.data.includes('New Message')) {
        setAlertVisible(true);
      }
    };

    ws.onclose = () => {
      console.log('WebSocket 连接关闭');
    };

    ws.onerror = (error) => {
      console.error('WebSocket 连接失败:', error);
    };

    // 在组件卸载时关闭 WebSocket
    return () => {
      if (ws) {
        ws.close();
      }
    };
  }, []);  // 空数组确保只在组件挂载时执行一次

  const handLogout = async () => {
    const res = await logout({ account: localStorage.getItem('account') });
  };

  useEffect(() => {
    setStatus(1);
  }, []);

  useEffect(() => {
    if (matchs[0]) {
      setUrl(matchs[0].pathname);
    }

    // const handleBeforeUnload = (event) => {
    //   const message = "确定离开页面吗？你未保存的更改将丢失。";
    //   event.returnValue = message;
    //   return message;
    // };

    // const handleUnload = () => {
    //   handLogout();
    // };
    // window.addEventListener('beforeunload', handleBeforeUnload);
    // window.addEventListener('unload', handleUnload);

    // return () => {
    //   window.removeEventListener('beforeunload', handleBeforeUnload);
    //   window.removeEventListener('unload', handleUnload);
    // };
  }, [matchs]);

  return (
    <div className='my-layout'>
      <div className="my-left">
        <LeftMenu />
      </div>
      <div className="my-right">
        <div className="my-top">
          {/* WebSocket 消息通过 Alert 显示 */}
          {isAlertVisible && (
            <Alert
              message="有新的消息"
              className='w-[200px] h-[35px] fixed top-4 left-[50%]'
              // description="有新的公告"
              type="info"
              showIcon
              closable
              onClose={() => setAlertVisible(false)}  // 关闭时隐藏 Alert
            />
          )}
          <TopMenu />
        </div>
        {
          url === '/young' ?
            <div className='my-home'>
              <Home />
            </div> :
            <div className="my-content">
              <div className='my-content-box'>
                <Content />
              </div>
            </div>
        }
      </div>
    </div>
  );
}
