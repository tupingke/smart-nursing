import React, { useState, useEffect } from 'react'
import { Button, Form, Input, message, Select } from 'antd';
import { LeftCircleTwoTone } from '@ant-design/icons';
import { getElderInfo, getDeviceDetail, getDeviceInfo, putDevice, bindDevice } from '@/api/elder/index';
import { useLocation } from 'react-router-dom';

export default function AddDevice() {
    const location = useLocation();
    const [antdForm] = Form.useForm();
    const [subForm, setSubForm] = useState({});
    //老人列表
    const [elderList, setElderList] = useState([]);
    // 编辑数据
    const [data, setData] = useState([]);
    // 获取设备列表
    const getDeviceInfoList = async () => {
        const res1 = await getDeviceInfo();
        const res2 = await getElderInfo();
        let data1 = {};
        let data2 = {};
        if (res1.code == 200 && res1.message == 'success' &&
            res2.code == 200 && res2.message == 'success') {
            data1 = res1.data.map((item) => {
                return {
                    label: item.elderName,
                    value: item.account,
                };
            });
            data2 = res2.data.map((item) => {
                return {
                    label: item.name,
                    value: item.account,
                };
            });
            let elderValues = data1.map(item => item.value);
            let list = data2.filter(item => !elderValues.includes(item.value));
            console.log('list', list);
            setElderList(list);
        }
    };

    // 获取设备详情
    const getDeviceDetailList = async (account) => {
        try {
            const res = await getDeviceDetail({ account: account });
            if (res.code == 200 && res.message == 'success') {
                let elder = {
                    account: res.data[0].account,
                    elderName: res.data[0].elderName,
                }
                setData(res.data[0]);
                antdForm.setFieldsValue({
                    elder: res.data[0].elderName,
                    url: res.data[0].url,
                    deviceName: res.data[0].deviceName,
                    clientId: res.data[0].clientId,
                    username: res.data[0].username,
                    passwd: res.data[0].passwd,
                    deviceKey: res.data[0].deviceKey,
                });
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

    const onFinish = async (values) => {
        let form = {
            ...subForm,
            url: values.url,
            deviceName: values.deviceName,
            clientId: values.clientId,
            username: values.username,
            passwd: values.passwd,
            deviceKey: values.deviceKey,
        }
        if (data.length === 0) {
            const res = await bindDevice(form);
            if (res.code === 200 && res.message == 'success') {
                message.success('添加成功');
                setTimeout(() => {
                    window.history.back();
                }, 1000);
            }
        } else {
            let newForm = {
                ...form,
                id: data.id,
            }
            const res = await putDevice(newForm);
            if (res.code == 200 && res.message == 'success') {
                message.success('修改成功');
                setTimeout(() => {
                    window.history.back();
                }, 1000);
            }
        }
    }

    useEffect(() => {
        antdForm.setFieldValue('url', 'iot-06z00johgiehfhl.mqtt.iothub.aliyuncs.com');
        const account = new URLSearchParams(location.search).get('account');
        getDeviceInfoList();
        if (account) {
            getDeviceDetailList(account);
        }
    }, []);

    return (
        <div>
            <div
                className='w-[60px] flex justify-start items-center cursor-pointer mb-8'
                onClick={() => { window.history.back() }}>
                <LeftCircleTwoTone className='text-[18px] mr-2' />
                <span className='text-[#8dbeff] text-[16px] border-b border-[#8dbeff]'>返回</span>
            </div>
            <Form className='w-full mt-8'
                name="basic"
                onFinish={onFinish}
                autoComplete="off"
                form={antdForm}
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
                    label="设备URL"
                    name="url"
                    className='w-[350px]'
                    rules={[
                        {
                            required: true,
                            message: '请填写完整',
                        },
                    ]}
                >
                    <Input.Password
                        allowClear
                        style={{ width: 350, }}
                        placeholder='请填写...'
                    />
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
                        <Button className='w-[100px]' onClick={() => antdForm.resetFields()}>
                            重置
                        </Button>
                    </div>
                </Form.Item>
            </Form>
        </div>
    )
}
