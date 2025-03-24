import React, { useState, useEffect } from 'react';
import { Form, Button, Input, Select, message } from 'antd';
import { LeftCircleTwoTone } from '@ant-design/icons';
import { getFamily, getStaffFamily } from "@/api/family/index";
import { postElderRequir } from "@/api/elder/index";
import { useAuthority } from '@/util/authority';

const { TextArea } = Input;
export default function EddRequire() {
    const authority = useAuthority();
    // 消息提示
    const [messageApi, messageApiHolder] = message.useMessage();
    const [antdForm] = Form.useForm();
    const [options, setOptions] = useState([]);
    const [formData, setFormData] = useState({});
    // 获取用户列表
    const getFamilyList = async () => {
        try {
            const res = await getFamily();
            if (res.code === 200 && res.message == 'success') {
                if (res.data.length > 0) {
                    let data = res.data.map((item) => {
                        return {
                            label: `${item.associatedOld}——${item.account}`,
                            value: `${item.associatedOld},${item.account}`,
                        };
                    });
                    setOptions(data);
                }
            }
        } catch (error) {
            console.error(error);
        }
    };
    // 获取用户列表
    const getStaffFamilyList = async () => {
        let accounts = JSON.parse(localStorage.getItem('user')).careElder.trim() || "";
        if (accounts) {
            accounts = accounts.split(',');
        }
        try {
            const res = await getStaffFamily({ accounts: accounts });
            if (res.code === 200 && res.message == 'success') {
                if (res.data.length > 0) {
                    let data = res.data.map((item) => {
                        return {
                            label: `${item.associatedOld}——${item.account}`,
                            value: `${item.associatedOld},${item.account}`,
                        };
                    });
                    setOptions(data);
                }
            }
        } catch (error) {
            console.error(error);
        }
    };

    // 初始化
    useEffect(() => {
        if (authority) {
            getFamilyList();
        } else {
            getStaffFamilyList();
        }
    }, [authority]);

    // 提交
    const onFinish = async (values) => {
        let date = new Date().toLocaleString().split(' ')[0];
        date = date.replace(/\//g, '-');
        let form = {
            ...formData,
            requirement: values.requirement,
            date
        }
        try {
            const res = await postElderRequir(form);
            if (res.code === 200 && res.message == 'success') {
                messageApi.open({
                    type: 'success',
                    content: '提交成功',
                });
                setTimeout(() => {
                    window.history.back();
                }, 1000);
            } else {
                messageApi.open({
                    type: 'error',
                    content: '提交失败',
                });
            }
        } catch (error) {
            console.error(error);
        }

    };

    // 选择用户
    const handleChange = (value) => {
        let form = {
            elder: value.split(',')[0],
            account: value.split(',')[1],
        }
        setFormData(form);
    };

    return (
        <div className=''>
            {messageApiHolder}
            <div
                className='w-[60px] flex justify-start items-center cursor-pointer'
                onClick={() => { window.history.back() }}>
                <LeftCircleTwoTone className='text-[18px] mr-2' />
                <span className='text-[#8dbeff] text-[16px] border-b border-[#8dbeff]'>返回</span>
            </div>
            <div className='p-4'>
                <Form className='w-full'
                    form={antdForm}
                    name="antdForm"
                    wrapperCol={{
                        span: 16,
                    }}
                    onFinish={onFinish}
                    autoComplete="off"
                >
                    <Form.Item
                        label="家属选择"
                        name="user"
                        className='w-[600px] mb-12 mt-4'
                        rules={[
                            {
                                required: true,
                                message: '请选择需要发送的账号',
                            },
                        ]}
                    >
                        <Select
                            allowClear
                            style={{
                                width: 240,
                            }}
                            onChange={handleChange}
                            placeholder="请选择需要发送的账号"
                            options={options}
                        />

                    </Form.Item>
                    <Form.Item
                        label="需求信息"
                        name="requirement"
                        className='w-[600px]'
                        rules={[
                            {
                                required: true,
                                message: '请输入需求信息',
                            },
                        ]}
                    >
                        <TextArea placeholder="请输入需求信息" allowClear />
                    </Form.Item>
                    <Form.Item label={null} className='w-[500px] mt-12'>
                        <div className="flex gap-6">
                            <Button className='w-[150px]' type="primary" htmlType="submit">
                                提交
                            </Button>
                            <Button className='w-[150px]' onClick={() => antdFormform.resetFields()}>
                                重置
                            </Button>
                        </div>
                    </Form.Item>
                </Form>
            </div>
        </div>
    )
}
