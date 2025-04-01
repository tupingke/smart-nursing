import React, { useState } from 'react'
import { Tabs } from 'antd';
import { LeftCircleTwoTone } from '@ant-design/icons';
import Device from './components/Device';
import DeviceWeb from './components/DeviceWeb';

export default function addDevice() {
    const [activeKey, setActiveKey] = useState('1');
    const items = [
        {
            key: '1',
            label: '家属设备查看',
            children: <Device changeKey={onChange} />,
        },
        {
            key: '2',
            label: '养老院设备查看',
            disabled: true,
            children: <DeviceWeb />,
        },
    ];

    function onChange(key) {
        setActiveKey(key);
    };

    const changeActiveKey = (key) => {
        setActiveKey(key);
    }

    return (
        <>
            <div
                className='w-[60px] flex justify-start items-center cursor-pointer mb-8'
                onClick={() => { window.history.back() }}>
                <LeftCircleTwoTone className='text-[18px] mr-2' />
                <span className='text-[#8dbeff] text-[16px] border-b border-[#8dbeff]'>返回</span>
            </div>
            <div>
                <Tabs activeKey={activeKey} items={items} onChange={changeActiveKey} />
            </div>
        </>
    )
}
