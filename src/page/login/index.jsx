import React, { useState } from 'react'
import { Button, Form, Input, message } from 'antd';
import './index.scss';
import pageIcon from "@/assets/icons/page-icon.svg";
import { login } from '@/api/login';
import { useDispatch } from "react-redux";
import CryptoJS from 'crypto-js';
import bgImg from "@/assets/images/loginImg.png"
import { getStaffInfo, putStaffInfo } from "@/api/staffs";

export default function Login() {

    const dispatch = useDispatch();

    const getStaffInfoById = async (id) => {
        let res = await getStaffInfo(id);
        if (res.code === 200 && res.message == 'success') {
            let data = {
                ...res.data,
                status: 1
            }
            editUser(data);
        }
    };

    const editUser = async (user) => {
        let res = await putStaffInfo(user);
        if (res.code === 200 && res.message === 'success') {
            message.success('登录成功');
            setTimeout(() => {
                location.href = '/#/young'
            }, 1000)
        } else {
            message.error("登录失败")
        }
    };
    const onFinish = async (values) => {

        const res = await login(values);
        if (res.code === 200 && res.message === 'success') {
            let str = res.data.authority + res.data.account;
            const encrypted = CryptoJS.AES.encrypt(str, "authority");
            const token = encrypted.toString();
            getStaffInfoById(res.data.id);
            localStorage.setItem('id', res.data.id);
            localStorage.setItem('authority', token);
            localStorage.setItem('account', res.data.account);
            localStorage.setItem('name', res.data.name);
            localStorage.setItem('user', JSON.stringify(res.data));
        } else {
            message.error('登录失败');
        }
    };
    return (
        <div className="my-login-page w-full h-full flex justify-center items-center">
            <div
                className="login-box bg-[#fff] opacity-80 w-[70%] h-[70%] flex border border-[#fff] rounded-lg overflow-hidden">
                <div className='my-login w-[50%] flex flex-col justify-center items-center'>
                    <div
                        className='flex text-[#175678] text-[2.25rem] italic justify-center items-center'>
                        <img src={pageIcon} alt="" className='w-[2.25rem] h-[2.25rem]' />
                        <span>欢迎使用智慧养老院监测系统</span>
                    </div>
                    <div className='w-full h-[300px] overflow-hidden flex flex-col justify-center items-center rounded-lg'>
                        <Form className='w-full'
                            name="basic"
                            labelCol={{
                                span: 6,
                            }}
                            onFinish={onFinish}
                            autoComplete="off"
                        >
                            <Form.Item
                                label="账号"
                                name="account"
                                className='w-[85%]'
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
                                className='w-[85%]'
                                rules={[
                                    {
                                        required: true,
                                        message: '请输入密码',
                                    },
                                ]}
                            >
                                <Input.Password />
                            </Form.Item>

                            <Form.Item label={null} className='w-[85%]'>
                                <Button className='w-[100%]' type="primary" htmlType="submit">
                                    登录
                                </Button>
                            </Form.Item>
                        </Form>
                    </div>
                </div>
                <div
                    className="login-right flex-1 flex flex-col justify-center items-center rounded-lg bg-[#1890ff]">
                    <div>
                        <img src={bgImg} alt="" />
                    </div>
                    <div>

                    </div>
                </div>
            </div>
        </div>
    )
}
