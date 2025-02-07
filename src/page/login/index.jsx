import React from 'react'
import { Button, Checkbox, Form, Input } from 'antd';
import './index.scss';
import pageIcon from "@/assets/icons/page-icon.svg"

const onFinish = (values) => {
    console.log('Success:', values);
    if (values.remember) {
        sessionStorage.setItem('account', values.account);
        sessionStorage.setItem('password', values.password);
    } else {
        sessionStorage.removeItem('account');
        sessionStorage.removeItem('password');
    }
};

export default function Login() {
    return (
        <div className='my-login'>
            <div className='flex text-[#175678] text-[60px] italic justify-center items-center'>
                <img src={pageIcon} alt="" className='w-[60px] h-[60px]' />
                <span>智慧养老院</span>
            </div>

            <div className='w-[600px] h-[300px] flex flex-col justify-center items-center bg-[#175678] rounded-lg'>
                <Form className='w-full'
                    name="basic"
                    labelCol={{
                        span: 8,
                    }}
                    wrapperCol={{
                        span: 16,
                    }}
                    style={{
                        maxWidth: 600,
                    }}
                    initialValues={{
                        remember: true,
                    }}
                    onFinish={onFinish}
                    autoComplete="off"
                >
                    <Form.Item
                        label="账号"
                        name="account"
                        className='w-[500px]'
                        rules={[
                            {
                                required: true,
                                message: '请输入账号',
                            },
                        ]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="密码"
                        name="password"
                        className='w-[500px]'
                        rules={[
                            {
                                required: true,
                                message: '请输入密码',
                            },
                        ]}
                    >
                        <Input.Password />
                    </Form.Item>

                    <Form.Item name="remember" valuePropName="checked" label={null} className='w-[500px]'>
                        <Checkbox className='text-[#fff]'>记住我</Checkbox>
                    </Form.Item>

                    <Form.Item label={null} className='w-[500px]'>
                        <Button className='w-[200px]' type="primary" htmlType="submit">
                            登录
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    )
}
