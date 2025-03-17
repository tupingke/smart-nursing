import React, { useState, useEffect } from 'react'
import { Button, Form, Input, message, Select } from 'antd';
import { LeftCircleTwoTone } from '@ant-design/icons';
import { getRooms } from '@/api/room/index';
import { getElderInfo } from '@/api/elder/index';

export default function AddDevice() {
    const [form] = Form.useForm();
    const [subForm, setSubForm] = useState({});
    //老人列表
    const [elderList, setElderList] = useState([]);
    // 消息提示
    const [messageApi, messageApiHolder] = message.useMessage();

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

    // 选择框
    const handleChange = (value, option) => {
        let form = {
            ...subForm,
            account: value,
            username: option.label,
        }
        setSubForm(form);
    };

    const onFinish = (values) => {
        console.log('选择的老人', subForm);
        console.log('表单提交', values);
    }

    useEffect(() => {
        getElderList();
    }, []);

    return (
        <div>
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
