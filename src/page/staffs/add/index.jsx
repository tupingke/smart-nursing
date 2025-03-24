import React, { useState, useEffect } from 'react';
import { Form, Button, Input, Select, message, DatePicker, InputNumber } from 'antd';
import { LeftCircleTwoTone } from '@ant-design/icons';
import { getFamily } from "@/api/family/index";
import { getStaffInfo, putStaffInfo, postStaffInfo } from '@/api/staffs';
import { useAuthority } from '@/util/authority';
import { useLocation } from 'react-router-dom';
import dayjs from 'dayjs';

const { TextArea } = Input;

export default function AddStaff() {
  const location = useLocation();

  const authority = useAuthority();
  const [antdForm] = Form.useForm();
  const [options, setOptions] = useState([]);
  const [editForm, setEditForm] = useState({});

  // 日期格式
  function formatDate(date) {
    const newDate = new Date(date);
    const year = newDate.getFullYear();
    const month = String(newDate.getMonth() + 1).padStart(2, '0');
    const day = String(newDate.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // 获取用户列表
  const getFamilyList = async () => {
    try {
      const res = await getFamily();
      if (res.code === 200 && res.message == 'success') {
        if (res.data.length > 0) {
          let data = res.data.map((item) => {
            return {
              label: item.associatedOld,
              value: item.account,
            };
          });
          setOptions(data);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  // 获取员工信息
  const getStaffInfoList = async (id) => {
    const res = await getStaffInfo(id);
    if (res.code === 200 && res.message == 'success') {
      antdForm.setFieldsValue({
        ...res.data,
        enterDate: dayjs(res.data.enterDate),
        careElder: res.data.careElder ? res.data.careElder.split(',') : [],
      });
      setEditForm(res.data);
    }
  };

  useEffect(() => {
    let id = new URLSearchParams(location.search).get('id');
    if (id) {
      getStaffInfoList(id);
    }
  }, []);

  // 初始化
  useEffect(() => {
    getFamilyList();
  }, [authority]);

  // 提交
  const onFinish = async (values) => {
    // 手机号验证
    const phonePattern = /^[1][3,4,5,6,7,8,9][0-9]{9}$/;
    if (!phonePattern.test(values.phone)) {
      message.error('手机号格式不正确，请输入有效的手机号');
      return;
    }
    let enterDate = formatDate(values.enterDate);
    if (editForm.id) {
      let form = {
        ...values,
        id: editForm.id,
        password: editForm.password,
        account: editForm.account,
        enterDate,
        status: editForm.status,
        careElder: values.careElder.join(',')
      }
      const res = await putStaffInfo(form);
      if (res.code === 200 && res.message == 'success') {
        message.success('修改成功');
        setTimeout(() => {
          window.history.back();
        }, 1000);
      }
    } else {
      let form = {
        ...values,
        enterDate,
        status: 0,
        careElder: values.careElder ? values.careElder.join(',') : ''
      }
      const res = await postStaffInfo(form);
      if (res.code === 200 && res.message == 'success') {
        message.success('添加成功');
        setTimeout(() => {
          window.history.back();
        }, 1000);
      }
    }
  };

  return (
    <div className=''>
      <div
        className='w-[60px] flex justify-start items-center cursor-pointer mb-4'
        onClick={() => { window.history.back() }}>
        <LeftCircleTwoTone className='text-[18px] mr-2' />
        <span className='text-[#8dbeff] text-[16px] border-b border-[#8dbeff]'>返回</span>
      </div>
      <div className='p-2'>
        <Form className='w-full'
          form={antdForm}
          name="antdForm"
          labelCol={{
            span: 4,
          }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            label="姓名"
            name="name"
            className='w-[600px]'
            rules={[
              {
                required: true,
                message: '请输入姓名',
              },
            ]}
          >
            <Input placeholder="请输入姓名" allowClear className='w-[240px]' />
          </Form.Item>
          <Form.Item
            label="电话"
            name="phone"
            className='w-[600px]'
            rules={[
              {
                required: true,
                message: '请输入电话',
              },
            ]}
          >
            <InputNumber placeholder="请输入电话" className='w-[240px]' />
          </Form.Item>
          <Form.Item
            label="入职日期"
            name="enterDate"
            className='w-[600px]'
            rules={[
              {
                required: true,
                message: '请选择入职日期',
              },
            ]}
          >
            <DatePicker placeholder="请选择入职日期" />
          </Form.Item>
          <Form.Item
            label="权限"
            name="authority"
            className='w-[600px]'
            rules={[
              {
                required: true,
                message: '请选择权限',
              },
            ]}
          >
            <Select
              allowClear
              style={{
                width: 240,
              }}
              placeholder="请选择权限"
              options={[{
                value: 'admin',
                label: '管理员',
              },
              {
                value: 'staff',
                label: '普通用户',
              }]}
            />
          </Form.Item>
          <Form.Item
            label="职称"
            name="job"
            className='w-[600px]'>
            <Input placeholder="请输入职称" allowClear className='w-[240px]' />
          </Form.Item>
          <Form.Item
            label="老人选择"
            name="careElder"
            className='w-[600px] mb-12'>
            <Select
              allowClear
              showSearch
              filterOption={(input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
              }
              maxTagCount={2}
              style={{
                width: 280,
              }}
              disabled={editForm.authority === 'admin'}
              mode="multiple"
              placeholder="请选择老人"
              options={options}
            />

          </Form.Item>
          <Form.Item label={null} className='w-[500px] mt-12'>
            <div className="flex gap-6">
              <Button className='w-[150px]' type="primary" htmlType="submit">
                提交
              </Button>
              <Button className='w-[150px]' onClick={() => antdForm.resetFields()}>
                重置
              </Button>
            </div>
          </Form.Item>
        </Form>
      </div>
    </div>
  )
}
