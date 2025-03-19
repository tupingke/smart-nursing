import React, { useState, useEffect } from 'react'
import { Button, Form, Input, message, Select } from 'antd';
import { LeftCircleTwoTone } from '@ant-design/icons';
import { getElderInfo, getDeviceDetail } from '@/api/elder/index';
import { useLocation } from 'react-router-dom';

export default function AddDevice() {
    const location = useLocation();
    const [form] = Form.useForm();
    const [subForm, setSubForm] = useState({});
    //老人列表
    const [elderList, setElderList] = useState([]);
    // 数据
    const [data, setData] = useState([]);
    // 获取老人列表
    const getElderList = async () => {
        try {
            const res = await getElderInfo();
            if (res.code == 200 && res.message == 'success') {
                let data = res.data.map((item) => {
                    return {
                        label: item.name,
                        value: item.account,
                    };
                });
                setElderList(data);
            }
        } catch (error) {
            message.error('获取老人列表失败');
        }
    };

    // 获取设备详情
    const getDeviceDetailList = async (account) => {
        try {
            const res = await getDeviceDetail({ account: account });
            if (res.code == 200 && res.message == 'success') {
                console.log('设备详情', res.data);
                let elder = {
                    account: res.data.account,
                    elderName: res.data.elderName,
                }
                setData(res.data);
                form.setFieldsValue({
                    elder: res.data.account,
                    deviceName: res.data.deviceName,
                    clientId: res.data.clientId,
                    username: res.data.username,
                    passwd: res.data.passwd,
                    deviceKey: res.data.deviceKey,
                })
                setSubForm(elder);
            }
        } catch (error) {
            message.error('获取设备详情失败');
        }
    }
    // 选择框
    const handleChange = (value, option) => {
        let form = {
            account: value,
            elderName: option.label,
        }
        setSubForm(form);
    };

    const onFinish = (values) => {
        console.log('选择的老人', subForm);
        console.log('表单提交', values);
    }

    useEffect(() => {
        getElderList();
        const account = new URLSearchParams(location.search).get('account');
        console.log('account', account);
        if (account) {
            getDeviceDetailList(account);
        }
    }, []);

    return (
        <div>
            <div
                className='flex justify-start items-center cursor-pointer mb-8'
                onClick={() => { window.history.back() }}>
                <LeftCircleTwoTone className='text-[18px] mr-2' />
                <span className='text-[#8dbeff] text-[16px] border-b border-[#8dbeff]'>返回</span>
            </div>
            <Form className='w-full mt-8'
                name="basic"
                onFinish={onFinish}
                autoComplete="off"
                form={form}
                labelCol={{
                    span: 9,
                }}>
                <Form.Item
                    label="选择老人"
                    name="elder"
                    className='w-[350px]'
                    rules={[
                        {
                            required: true,
                            message: '请选择老人',
                        },
                    ]}
                >
                    <Select
                        allowClear
                        style={{
                            width: 350,
                        }}
                        onChange={handleChange}
                        placeholder="请选择老人"
                        options={elderList}
                    />
                </Form.Item>
                <Form.Item
                    label="设备名"
                    name="deviceName"
                    className='w-[350px]'
                    rules={[
                        {
                            required: true,
                            message: '请填写完整',
                        },
                    ]}
                >
                    <Input allowClear style={{ width: 350, }} placeholder='请填写...' />
                </Form.Item>
                <Form.Item
                    label="设备clientId"
                    name="clientId"
                    className='w-[350px]'
                    rules={[
                        {
                            required: true,
                            message: '请填写完整',
                        },
                    ]}
                >
                    <Input.Password allowClear style={{ width: 350, }} placeholder='请填写...' />
                </Form.Item>
                <Form.Item
                    label="用户名username"
                    name="username"
                    className='w-[350px]'
                    rules={[
                        {
                            required: true,
                            message: '请填写完整',
                        },
                    ]}
                >
                    <Input.Password allowClear style={{ width: 350, }} placeholder='请填写...' />
                </Form.Item>
                <Form.Item
                    label="设备密码"
                    name="passwd"
                    className='w-[350px]'
                    rules={[
                        {
                            required: true,
                            message: '请填写完整',
                        },
                    ]}
                >
                    <Input.Password allowClear style={{ width: 350, }} placeholder='请填写...' />
                </Form.Item>
                <Form.Item
                    label="设备密钥"
                    name="deviceKey"
                    className='w-[350px]'
                    rules={[
                        {
                            required: true,
                            message: '请填写完整',
                        },
                    ]}
                >
                    <Input.Password allowClear style={{ width: 350, }} placeholder='请填写...' />
                </Form.Item>

                <Form.Item label={null} className='w-[500px]'>
                    <div className="flex gap-6">
                        <Button className='w-[100px]' type="primary" htmlType="submit">
                            提交
                        </Button>
                        <Button className='w-[100px]' onClick={() => form.resetFields()}>
                            重置
                        </Button>
                    </div>
                </Form.Item>
            </Form>
        </div>
    )
}
