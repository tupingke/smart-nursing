import { React, useEffect, useState } from 'react';
import { Button, List, Modal, Card, Avatar } from 'antd';
import people from "@/assets/icons/home-people.svg";
import staff from "@/assets/icons/home-staff.svg";
import line from "@/assets/icons/home-line.svg";
import welcome from "@/assets/icons/home-wel.svg";
import { useNavigate } from 'react-router-dom';
import { SoundOutlined } from '@ant-design/icons';
import {HomePhotoSlide} from '@/page/components/HomeSlide';

export default function Home() {

    const navigate = useNavigate();
    const [modal, contextHolder] = Modal.useModal();

    const [topList, setTopList] = useState([
        {
            icon: welcome,
            title: '你好呀！小天才',
            count: '欢迎登录',
            url: "/staff/center"
        },
        {
            icon: staff,
            title: '员工数量(人)',
            count: 25,
            url: "/staff"
        },
        {
            icon: line,
            title: '在线人数(人)',
            count: 5,
            url: "/staff"
        },
        {
            icon: people,
            title: '老人数量(人)',
            count: 25,
            url: "/elder"
        },
    ]);

    const toPage = (item) => {
        navigate(item);
    };
    const messageData = [
        {
            date: "2024-12-21",
            title: "元旦放假通知",
            message: "2024年1月1日至2024年1月7日放假，共7天，调休为2024年1月8日。",
            publisher: "小天才"
        },
        {
            date: "2025-01-12",
            title: "春节放假通",
            message: "2025年2月1日至2025年2月15日放假，共15天，调休为2025年2月16日。",
            publisher: "小天才"
        },
        {
            date: "2025-02-07",
            title: "金智秀2.14 solo2 快去多多支持一下吧！",
            message: "2025年2月14日，金智秀2.14 solo2 快去多多支持一下吧！超级好听",
            publisher: "sooooo"
        },
    ];

    const showMessageModal = (item) => {
        console.log(item);
        modal.info({
            title: item.title,
            content: item.message,
            okText: '了解',
        });
    };

    const contentStyle = {
        margin: 0,
        height: '360px',
        color: '#fff',
        lineHeight: '160px',
        textAlign: 'center',
        background: '#364d79',
    };

    return (
        <div className='flex flex-col items-center'>
            <HomePhotoSlide />
            <div className='w-full h-full p-6'>
                <div className='w-full h-full flex justify-between flex-wrap'>
                    {topList.map((item, index) => {
                        return (
                            <Button key={index}
                                className='w-[240px] h-[100px] 
                                       flex items-center bg-[#fff] p-6 rounded-md mb-[24px]'
                                onClick={() => toPage(item.url)}>
                                <div className='w-full flex items-center justify-between'>
                                    <img src={item.icon} width={60} alt={item.name || '图标'} />
                                    <div>
                                        <p className='text-[#767f7f]'>{item.title}</p>
                                        <p className='text-[#808181] font-bold'>{item.count}</p>
                                    </div>
                                </div>
                            </Button>
                        )
                    })}
                </div>
                <div className='w-full flex justify-between mb-[24px]'>
                <div className='w-[48%]'>
                        <Card>
                            <Card.Meta
                                avatar={<Avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=1" />}
                                title="Card title"
                                description={
                                    <>
                                        <p>This is the description</p>
                                        <p>This is the description</p>
                                    </>
                                }
                            />
                        </Card>
                    </div>
                    <div className='w-[48%]'>
                        <List
                            header={<div>最近公告<SoundOutlined className='ml-4' /></div>}
                            bordered
                            dataSource={messageData}
                            className='bg-[#fff]'
                            size='small'
                            renderItem={(item) => (
                                <List.Item>
                                    <div className="w-[90%] flex gap-4 overflow-hidden">
                                        <span className="whitespace-nowrap overflow-hidden text-ellipsis w-[20%]">
                                            {item.date}
                                        </span>
                                        <span className="whitespace-nowrap overflow-hidden text-ellipsis w-[55%]">
                                            {item.title}
                                        </span>
                                        <span className="whitespace-nowrap overflow-hidden text-ellipsis w-[20%]">
                                            {item.publisher}
                                        </span>
                                    </div>
                                    <Button type="link" onClick={() => showMessageModal(item)}>详情</Button>
                                    {contextHolder}
                                </List.Item>
                            )}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
