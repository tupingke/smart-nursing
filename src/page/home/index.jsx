import { React, useEffect, useState } from 'react';
import { Button, List, Form, Input, Modal, message } from 'antd';
import people from "@/assets/icons/home-people.svg";
import staff from "@/assets/icons/home-staff.svg";
import line from "@/assets/icons/home-line.svg";
import welcome from "@/assets/icons/home-wel.svg";
import { useNavigate } from 'react-router-dom';
import { SoundOutlined } from '@ant-design/icons';
import { HomePhotoSlide } from '@/page/components/HomeSlide';
import { useAuthority } from '@/util/authority';
import { getElderInfo } from '@/api/elder/index';
import { getStaffs } from '@/api/staffs/index';
import { getActivity, postActivity, putActivity, delActivity } from '@/api/activity/index';
import VirtualList from 'rc-virtual-list';

const { TextArea } = Input;
export default function Home() {
    const authority = useAuthority();
    const [addForm] = Form.useForm();
    const [editForm] = Form.useForm();
    const [delId, setDelId] = useState();

    // 消息提示
    const [messageApi, messageApiHolder] = message.useMessage();

    const navigate = useNavigate();
    // 活动详情弹窗
    const [modal, contextHolder] = Modal.useModal();
    const [isModalDel, setIsModalDel] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    // 卡片
    const [topList, setTopList] = useState([]);
    //活动
    const [messageData, setMessageData] = useState([]);
    //编辑活动
    const [eidtData, setEditData] = useState({});

    // 初始化
    useEffect(() => {
        getCardList();
        getActivityData();
    }, []);
    // 获取卡片数据
    const getCardList = async () => {
        try {
            const res1 = await getElderInfo();
            const res2 = await getStaffs();
            if (res1.code === 200 && res2.code === 200) {
                let elderCount = res1.data.length;
                let staffCount = res2.data.length;
                let staffLine = res2.data.filter(item => item.status == 1).length;
                setTopList([
                    {
                        icon: welcome,
                        title: `你好呀！${localStorage.getItem('name')}`,
                        count: '欢迎登录',
                        url: "/staff/center"
                    },
                    {
                        icon: staff,
                        title: '员工数量(人)',
                        count: staffCount,
                        url: "/staff"
                    },
                    {
                        icon: line,
                        title: '员工在线人数(人)',
                        count: staffLine,
                        url: "/staff"
                    },
                    {
                        icon: people,
                        title: '老人总数量(人)',
                        count: elderCount,
                        url: "/elder"
                    },
                ])
            };
        } catch (error) {
            console.error(error);
        }
    };
    // 获取活动
    const getActivityData = async () => {
        try {
            const res = await getActivity();
            if (res.code === 200 && res.message == 'success') {
                setMessageData(res.data);
            }
        } catch (error) {

        }
    };
    // 打开编辑活动弹窗
    const showEditModal = (item) => {
        setIsEditOpen(true);
        setEditData(item);
        editForm.setFieldsValue({
            title: item.title,
            activity: item.activity,
        });
    };
    // 编辑活动保存
    const handleEditOk = async () => {
        const values = await editForm.validateFields();
        let form = {
            id: eidtData.id,
            title: values.title,
            activity: values.activity,
            publisher: eidtData.publisher,
            date: eidtData.date
        }
        setIsEditOpen(false);
        try {
            const res = await putActivity(form);
            if (res.code === 200 && res.message == 'success') {
                messageApi.open({
                    type: 'success',
                    content: '修改成功',
                    onClose: () => {
                        getActivityData();
                    }
                })
            }
        } catch (error) {
            console.error(error);
        }
    };
    // 取消
    const handleEditCancel = () => {
        setIsEditOpen(false);
    };
    const handleDelCancel = () => {
        setIsModalDel(false);
    };

    // 页面跳转
    const toPage = (item) => {
        if (authority || item=='/staff/center') {
            navigate(item);
        }
    };
    // 活动详情
    const showMessageModal = (item) => {
        modal.info({
            title: item.title,
            content: item.activity,
            okText: '了解',
        });
    };
    const delActivityData = async () => {
        const res = await delActivity(delId);
        if (res.code === 200 && res.message == 'success') {
            messageApi.open({
                type: 'success',
                content: '删除成功',
            });
            await getActivityData();
            setIsModalDel(false);
        } else (
            messageApi.open({
                type: 'error',
                content: '删除失败',
            })
        )
    }
    // 删除活动
    const delListItem = (item) => {
        setIsModalDel(true);
        setDelId(item.id)
    };


    // 发布活动
    const onFinish = async (values) => {
        let date = new Date().toLocaleString().split(' ')[0];
        date = date.replace(/\//g, '-');
        let form = {
            activity: values.activity,
            title: values.title,
            publisher: localStorage.getItem('name'),
            date
        }
        try {
            const res = await postActivity(form);
            if (res.code === 200 && res.message == 'success') {
                messageApi.open({
                    type: 'success',
                    content: '发布成功',
                });
                await getActivityData();
            }
        } catch (error) {
            console.error(error);
        }

    };
    return (
        <div className='flex flex-col items-center'>
            {messageApiHolder}
            <HomePhotoSlide />
            <div className='w-full h-full p-6'>
                <div className='rounded-md w-full h-[150px] bg-white flex justify-around items-center mb-[24px]'>
                    {topList.map((item, index) => {
                        return (
                            <Button key={index}
                                className='w-[230px] h-[100px] 
                                       flex flex-wrap items-center bg-[#fff] p-6 rounded-md '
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
                <div className='w-full flex justify-around mb-[24px] bg-white rounded-md '>
                    <div className='w-[48%] p-6'>
                        <div className='mb-4 border-b'>最近公告<SoundOutlined className='ml-4' /></div>
                        <VirtualList
                            data={messageData}
                            itemKey='id'
                            itemHeight={50}
                            height={300}
                            className='bg-[#fff]'
                        >
                            {(item) => (
                                <List.Item style={{ display: 'flex', borderBottom: '1px solid #e5e7eb', justifyContent: 'space-between' }}>
                                    <div className="flex w-full gap-4">
                                        <span className="whitespace-nowrap overflow-hidden text-ellipsis w-[30%]">
                                            {item.date}
                                        </span>
                                        <span className="whitespace-nowrap overflow-hidden text-ellipsis w-[45%]">
                                            {item.title}
                                        </span>
                                        <span className="whitespace-nowrap overflow-hidden text-ellipsis w-[20%]">
                                            {item.publisher}
                                        </span>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button type="link" onClick={() => showMessageModal(item)}>详情</Button>
                                        {authority && (
                                            <>
                                                <Button variant="link" color="purple" onClick={() => showEditModal(item)}>编辑</Button>
                                                <Button type="link" danger onClick={() => delListItem(item)}>删除</Button>
                                            </>
                                        )}
                                    </div>
                                    {contextHolder}
                                </List.Item>
                            )}
                        </VirtualList>
                        <Modal width={400} title="删除公告" open={isModalDel} onOk={delActivityData} onCancel={handleDelCancel}>
                            <span>确定删除公告？</span>
                        </Modal>

                        <Modal title="编辑公告" open={isEditOpen} onOk={handleEditOk} onCancel={handleEditCancel}>
                            <Form className='w-full'
                                form={editForm}
                                name="editForm"
                                labelCol={{
                                    span: 4,
                                }}
                                wrapperCol={{
                                    span: 16,
                                }}
                                onFinish={handleEditOk}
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
                                    name="activity"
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
                            </Form>
                        </Modal>
                    </div>
                    {authority &&
                        <div className='w-[48%] p-6'>
                            <Form className='w-full'
                                form={addForm}
                                name="addForm"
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
                                    name="activity"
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
                                    <div className="flex gap-6">
                                        <Button className='w-[150px]' type="primary" htmlType="submit">
                                            发布
                                        </Button>
                                        <Button className='w-[150px]' onClick={() => addForm.resetFields()}>
                                            重置
                                        </Button>
                                    </div>
                                </Form.Item>
                            </Form>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}
