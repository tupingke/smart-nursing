import React, { useEffect, useState } from "react";
import { Divider, Avatar, Button, Form, Input, Modal } from 'antd';

export default function Center() {
  const [form] = Form.useForm();
  // 修改密码
  const [isPswModalOpen, setPswIsModalOpen] = useState(false);
  const [avater, setAvater] = useState('空');
  const showPswModal = () => {
    setPswIsModalOpen(true);
  };
  const handlePswOk = () => {
    form.validateFields()
      .then(values => {
        console.log('表单内容 修改密码', values);
        setPswIsModalOpen(false);
        form.resetFields();
      })
      .catch(err => { });
  };

  const handlePswCancel = () => {
    setPswIsModalOpen(false);
    form.resetFields();
  };
  const layout = {
    labelCol: {
      span: 6,
    },
  };

  useEffect(() => {
    if (localStorage.getItem('name')) {
      let avater = localStorage.getItem('name').split('')[0]
      setAvater(avater);
    }
    const intervalId = setInterval(() => {
      const now = new Date();
      setDateTime({
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <div>
        <div className="flex items-center">
          <span>头像：</span>
          <div className='w-[50px] h-[50px] flex justify-center items-center rounded-full bg-[#184784]'>
            <span className='text-[#fff] text-[24px]'>{avater}</span>
          </div></div>
        <Divider />
        <span>账号：4444</span>
        <Divider />
        <span>职位：职工</span>
        <Divider />
        <span>入职时间：2024-01-08</span>
        <Divider />
        <span>手机号：18888888888</span>
        <Divider />
        <Button type="primary" onClick={showPswModal}>
          修改密码
        </Button>
      </div>
      <Modal title="修改密码"
        open={isPswModalOpen}
        onOk={handlePswOk}
        onCancel={handlePswCancel}
        maskClosable={false}>
        <Form form={form} {...layout}>
          <Form.Item
            name="oldPwd"
            label="原密码"
            rules={[
              {
                required: true,
                message: '请输入原密码',
              },
            ]}
          >
            <Input.Password className="w-[300px]" placeholder="请输入原密码" />

          </Form.Item>
          <Form.Item
            name="newPassword"
            label="新密码"
            dependencies={['password']}
            rules={[
              {
                required: true,
                message: '请输入新密码',
              },
            ]}
          >
            <Input.Password className="w-[300px]" placeholder="请输入新密码" />

          </Form.Item>
          <Form.Item
            name="newPwd"
            label="确认新密码"
            rules={[
              {
                required: true,
                message: '请输入密码',
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password className="w-[300px]" placeholder="请再次输入新密码" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}
