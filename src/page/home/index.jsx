import { React, useEffect, useState } from 'react';
import { Button, List, Form, Input, Modal } from 'antd';
import people from "@/assets/icons/home-people.svg";
import staff from "@/assets/icons/home-staff.svg";
import line from "@/assets/icons/home-line.svg";
import welcome from "@/assets/icons/home-wel.svg";
import { useNavigate } from 'react-router-dom';
import { SoundOutlined } from '@ant-design/icons';
import { HomePhotoSlide } from '@/page/components/HomeSlide';
import { useAuthority } from '@/util/authority';
const { TextArea } = Input;
export default function Home() {
    const authority = useAuthority();
    const [form] = Form.useForm();

    const navigate = useNavigate();
    const [modal, contextHolder] = Modal.useModal();

    const [topList, setTopList] = useState([
        {
            icon: welcome,
            title: `你好呀！小天才`,
            count: '欢迎登录',
            url: "/staff/center"
        },
        {
            icon: staff,
            title: '员工数量(人)',
            count: 2,
            url: "/staff"
        },
        {
            icon: line,
            title: '在线人数(人)',
            count: 1,
            url: "/staff"
        },
        {
            icon: people,
            title: '老人数量(人)',
            count: 1,
            url: "/elder"
        },
    ]);

    // 页面跳转
    const toPage = (item) => {
        navigate(item);
    };
    // 活动内容
    const [messageData, setMessageData] = useState([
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
    ]);

    // 活动详情
    const showMessageModal = (item) => {
        console.log(item);
        modal.info({
            title: item.title,
            content: item.message,
            okText: '了解',
        });
    };

    // 删除活动
    const delActivity = (item) => {
        console.log("young delActivity", item);
        modal.confirm({
            title: '删除',
            content: ' 确定删除该条信息？',
            onOk() {
                console.log('OK');
            },
        });
    };
    // 发布活动
    const onFinish = (values) => {
        console.log('发布活动:', values);
        setTimeout(() => {
            form.resetFields();
        }, 500)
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
                                    {authority &&
                                        <Button type="link" danger onClick={() => delActivity(item)}>删除</Button>
                                    }
                                    {contextHolder}
                                </List.Item>
                            )}
                        />
                    </div>
                    {authority &&
                        <div className='w-[48%]'>
                            <Form className='w-full'
                                form={form}
                                name="basic"
                                labelCol={{
                                    span: 4,
                                }}
                                wrapperCol={{
                                    span: 16,
                                }}
                                onFinish={onFinish}
                                autoComplete="off"
                            >
                                <Form.Item
                                    label="活动名"
                                    name="title"
                                    className='w-[500px]'
                                    rules={[
                                        {
                                            required: true,
                                            message: '请输入活动名',
                                        },
                                    ]}
                                >
                                    <Input placeholder="输入活动名" allowClear />
                                </Form.Item>
                                <Form.Item
                                    label="活动内容"
                                    name="name"
                                    className='w-[500px]'
                                    rules={[
                                        {
                                            required: true,
                                            message: '请输入活动内容',
                                        },
                                    ]}
                                >
                                    <TextArea placeholder="输入活动内容" allowClear />
                                </Form.Item>
                                <Form.Item label={null} className='w-[500px] mt-12'>
                                    <Button className='w-[200px]' type="primary" htmlType="submit">
                                        发布
                                    </Button>
                                </Form.Item>
                            </Form>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}
