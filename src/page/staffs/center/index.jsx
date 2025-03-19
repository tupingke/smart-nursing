import React, { useEffect, useState } from "react";
import { Divider, Button, Form, Input, Modal, message, InputNumber } from 'antd';
import { getStaffInfo, putStaffInfo } from "@/api/staffs";

export default function Center() {
  const [form] = Form.useForm();
  const [isEditPhone, setIsEditPhone] = useState(false);
  const [phone, setPhone] = useState(null);
  // 修改密码
  const [isPswModalOpen, setPswIsModalOpen] = useState(false);
  const [avater, setAvater] = useState('空');
  const [user, setUser] = useState({});

  const getStaffInfoById = async () => {
    let user = localStorage.getItem('user');
    let res = await getStaffInfo(JSON.parse(user).id);
    if (res.code === 200 && res.message == 'success') {
      setUser(res.data);
      setPhone(res.data.phone);
    } else {
      message.error("获取用户信息失败")
    }
  };

  const editPhone = async () => {
    setIsEditPhone(true);
    const phoneRegex = /^1[3-9]\d{9}$/;
    const phoneString = phone.toString();
    let data;
    if (phoneString.length !== 11 || !phoneRegex.test(phone)) {
      message.error("手机号格式不正确");
      return;
    } else {
      data = {
        ...user,
        phone: phone,
      }
    }
    if (isEditPhone) {
      let res = await putStaffInfo(data)
      if (res.code === 200 && res.message == 'success') {
        message.success("修改成功")
        setIsEditPhone(false);
        getStaffInfoById();
      } else {
        message.error("修改失败")
      }
    }
  }

  const showPswModal = () => {
    setPswIsModalOpen(true);
  };
  const handlePswOk = async () => {
    try {
      const values = await form.validateFields();
      if (values.oldPwd === user.password) {
        let res = await putStaffInfo({
          ...user,
          password: values.newPassword,
        });
        if (res.code === 200 && res.message === 'success') {
          message.success("修改成功");
          setPswIsModalOpen(false);
          form.resetFields();
          getStaffInfoById();
        } else {
          message.error("修改失败");
        }
      } else {
        message.error("原密码不正确");
      }
    } catch (error) {
      message.error("表单验证失败");
    }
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
    getStaffInfoById();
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
        <span>账号：{user.account ?? '----'}</span>
        <Divider />
        <span>职位：{user.job ?? '----'}</span>
        <Divider />
        <span>入职时间：{user.enterDate ?? '----'}</span>
        <Divider />
        <div className="flex items-center">
          {!isEditPhone ?
            <div className="w-[300px]">手机号：{phone}</div> :
            <div className="w-[300px]">手机号：
              <InputNumber
                onChange={(value) => setPhone(value)}
                className="w-[150px]"
                value={phone} /></div>
          }
          <Button type="link" onClick={editPhone}>
            {isEditPhone ? '保存修改' : '修改手机号'}
          </Button>
        </div>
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
              {len: 6,message: '密码长度不能小于6位'}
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
