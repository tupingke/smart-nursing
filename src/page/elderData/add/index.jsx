import React from 'react'
import { Button, Form, Input, message, InputNumber } from 'antd';

const { TextArea } = Input;

export default function AddElder() {
  const [form] = Form.useForm();
  // 消息提示
  const [messageApi, messageApiHolder] = message.useMessage();

  // 表单提交
  const onFinish = (values) => {
    console.log('Success:', values);
  };

  return (
    <div className='px-6'>
      {messageApiHolder}
      <Form className='w-full'
        name="basic"
        onFinish={onFinish}
        autoComplete="off"
        form={form}
      >
        <Form.Item
          label="老人姓名"
          name="name"
          className='w-[350px]'
          rules={[
            {
              required: true,
              message: '请输入老人姓名',
            },
          ]}
        >
          <Input placeholder='输入老人姓名' />
        </Form.Item>
        <Form.Item
          label="老人年龄"
          name="age"
          className='w-[350px]'
          rules={[
            {
              required: true,
              message: '请输入老人年龄',
            },
          ]}
        >
          <InputNumber min={1} max={150} className='w-[150px]' placeholder='输入老人年龄' />
        </Form.Item>
        <Form.Item
          label="老人家属"
          name="familyName"
          className='w-[350px]'
          rules={[
            {
              required: true,
              message: '请填写老人家属',
            },
          ]}
        >
          <Input placeholder='请填写老人家属' />
        </Form.Item>
        <Form.Item
          label="家属电话"
          name="familyPhone"
          className='w-[350px]'
          rules={[
            {
              required: true,
              message: '请填写家属电话',
            },
          ]}
        >
          <InputNumber className='w-[350px]' placeholder='请填写家属电话' />
        </Form.Item>
        <Form.Item
          label="家庭住址"
          name="address"
          className='w-[350px]'
          rules={[
            {
              required: true,
              message: '请填写家庭住址',
            },
          ]}
        >
          <TextArea placeholder='请填写家庭住址' />
        </Form.Item>
        <Form.Item
          label="附加信息"
          name="illness"
          className='w-[350px]'
          rules={[
            {
              required: true,
              message: '请输入附加信息',
            },
          ]}
        >
          <TextArea placeholder='请输入附加信息如：忌口、疾病等' />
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
