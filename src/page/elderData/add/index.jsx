import React, { useState, useEffect } from 'react'
import { Button, Form, Input, message, InputNumber, DatePicker, Select, Radio } from 'antd';
import { LeftCircleTwoTone } from '@ant-design/icons';
import { getRooms, putRoom } from '@/api/room/index';
import { postElderInfo, putElderInfo, getElderInfoByAccount } from '@/api/elder/index';
import { putFamily, getStaffFamily } from '@/api/family';
import { useLocation } from 'react-router-dom';
import dayjs from 'dayjs';

const { TextArea } = Input;

export default function AddElder() {
  const location = useLocation();

  const [antdForm] = Form.useForm();
  const [subForm, setSubForm] = useState({});
  // 房间列表
  const [roomList, setRoomList] = useState([]);
  const [roomRecord, setRoomRecord] = useState([]);
  const [originalRoom, setOriginalRoom] = useState(null)
  // 家属
  const [familyList, setFamilyList] = useState([]);

  // 获取房间列表
  const getRoomsList = async () => {
    try {
      const res = await getRooms();
      if (res.code === 200 && res.message == 'success') {
        setRoomRecord(res.data);
        let data = res.data.map((item) => {
          return {
            label: `${item.room} 总床位：${item.bedNum}剩余床位：${item.emptyNum}`,
            value: item.room,
            disabled: item.emptyNum == 0,
          };
        });
        setRoomList(data);
      }
    } catch (error) {
      console.error(error);
    }
  };
  // 获取家属信息
  const getFamilyInfo = async (account) => {
    try {
      const res = await getStaffFamily({ accounts: [account] });
      if (res.code === 200 && res.message == 'success') {
        const familyData = res.data[0];
        setFamilyList(familyData)
      }
    } catch (error) {
      console.error(error);
    }
  };
  // 获取个人信息
  const getElderInfo = async (account) => {
    try {
      const res = await getElderInfoByAccount({ account: account });
      if (res.code === 200 && res.message == 'success') {
        const elderData = res.data[0];
        setSubForm(elderData);
        setOriginalRoom(elderData.room);
        getFamilyInfo(elderData.account);
        antdForm.setFieldsValue({
          address: elderData.address,
          gender: elderData.gender,
          birth: elderData.birth ? dayjs(elderData.birth) : null,
          enterDay: elderData.enterDay ? dayjs(elderData.enterDay) : null,
          familyName: elderData.familyName,
          familyPhone: elderData.familyPhone,
          name: elderData.name,
          room: elderData.room,
          illness: elderData.illness
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    antdForm.setFieldsValue({ gender: '男', });
    const account = new URLSearchParams(location.search).get('account');
    if (account) {
      getElderInfo(account);
    }
    getRoomsList();
  }, []);
  // 日期格式
  function formatDate(date) {
    const newDate = new Date(date);
    const year = newDate.getFullYear();
    const month = String(newDate.getMonth() + 1).padStart(2, '0');
    const day = String(newDate.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  // 表单提交
  const onFinish = (values) => {
    // 手机号验证
    const phonePattern = /^[1][3,4,5,6,7,8,9][0-9]{9}$/;
    if (!phonePattern.test(values.familyPhone)) {
      message.error('手机号格式不正确，请输入有效的手机号');
      return;
    }

    const formattedEnterDay = formatDate(values.enterDay);
    const formattedBirth = formatDate(values.birth);

    values.enterDay = formattedEnterDay;
    values.birth = formattedBirth;
    if (subForm?.id) {
      let newForm = {
        ...values,
        id: subForm.id,
        account: subForm.account,
      };
      editElder(newForm);
    } else {
      addElder(values);
    }
  };

  const addFamily = async (form) => {
    let phone = String(form.familyPhone);
    let psw = phone.slice(-6);
    let familyForm = {
      account: form.account,
      password: psw,
      associatedOld: form.name,
      elderRoom: form.room,
      memberName: form.familyName,
      phone: form.familyPhone,
      address: form.address,
    };
    try {
      const res = await putFamily(familyForm);
    } catch (error) {
      console.error(error);
    }
  }

  // 新增老人
  const addElder = async (form) => {
    let room = roomRecord.filter((item) => item.room == form.room);
    try {
      const res = await postElderInfo(form);
      if (res.code == 200 && res.message == 'success') {
        addFamily(res.data);
        message.success('新增成功');
        if (room.length > 0) {
          let roomRecord1 = {
            id: room[0].id,
            room: room[0].room,
            bedNum: room[0].bedNum,
            elderNum: room[0]?.elderNum + 1,
          };
          await putRoom(roomRecord1);
        }
        getRoomsList();
        setTimeout(() => {
          window.history.back();
        }, 1000);
      }
    } catch (error) {
      console.error(error);
    }
  }

  // 修改老人
  const editElder = async (form) => {
    let elderRoom = form.room;
    let familyForm = {
      id: familyList.id,
      account: familyList.account,
      password: familyList.password,
      associatedOld: form.name,
      elderRoom: elderRoom,
      memberName: form.familyName,
      phone: form.familyPhone,
      address: form.address,
    };
    const res = await putElderInfo(form);
    if (res.code == 200 && res.message == 'success') {
      let room = roomRecord.filter((item) => item.room == form.room);
      let originalRoomRecord = roomRecord.filter((item) => item.room == originalRoom);
      if (room.length > 0) {
        if (originalRoom == null) {
          let roomRecord1 = {
            id: room[0].id,
            room: room[0].room,
            bedNum: room[0].bedNum,
            elderNum: room[0]?.elderNum + 1,
          };
          await putRoom(roomRecord1);
        }
        if (room[0].room != originalRoom) {
          let roomRecord1 = {
            id: room[0].id,
            room: room[0].room,
            bedNum: room[0].bedNum,
            elderNum: room[0]?.elderNum + 1,
          };
          let record = {
            id: originalRoomRecord[0].id,
            room: originalRoomRecord[0].room,
            bedNum: originalRoomRecord[0].bedNum,
            elderNum: originalRoomRecord[0]?.elderNum - 1,
          }
          await putRoom(roomRecord1);
          await putRoom(record);
        }
      }
      await putFamily(familyForm);
      message.success('修改成功');
      setTimeout(() => {
        window.history.back();
      }, 1000);
      getRoomsList();

    } else {
      message.error('操作失败');
    }
  }

  return (
    <div className='px-6'>
      <div
        className='w-[60px] flex justify-start items-center cursor-pointer mb-8'
        onClick={() => { window.history.back() }}>
        <LeftCircleTwoTone className='text-[18px] mr-2' />
        <span className='text-[#8dbeff] text-[16px] border-b border-[#8dbeff]'>返回</span>
      </div>
      <Form className='w-full'
        name="basic"
        onFinish={onFinish}
        autoComplete="off"
        form={antdForm}
        labelCol={{
          span: 6,
        }}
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
          label="老人生日"
          name="birth"
          className='w-[350px]'
          rules={[
            {
              required: true,
              message: '请选择老人生日',
            },
          ]}
        >
          <DatePicker placeholder="请选择老人生日" />
        </Form.Item>
        <Form.Item
          label="老人性别"
          name="gender"
          className='w-[350px]'
          rules={[
            {
              required: true,
              message: '请选择老人性别',
            },
          ]}
        >
          <Radio.Group
            name="gender"
            // defaultValue={'男'}
            options={[
              {
                value: '男',
                label: '男',
              },
              {
                value: '女',
                label: '女',
              },
            ]}
          />
        </Form.Item>
        <Form.Item
          label="入住时间"
          name="enterDay"
          className='w-[350px]'
          rules={[
            {
              required: true,
              message: '请选择老人入住时间',
            },
          ]}
        >
          <DatePicker placeholder='请选择入住时间' />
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
        <div>
          <Form.Item
            label="房间"
            name="room"
            className='w-[350px]'
            rules={[
              subForm.room ? {
                required: true,
                message: '请选择老人入住房间',
              } : null,
            ]}>
            <Select
              allowClear
              style={{
                width: 260,
              }}
              placeholder="请选择老人入住房间"
              options={roomList}
            />
          </Form.Item>
          <Form.Item
            label="老人家属"
            name="familyName"
            className='w-[350px]'
          >
            <Input placeholder='请填写家属姓名' />
          </Form.Item>
          <Form.Item
            label="家庭住址"
            name="address"
            className='w-[350px]'
          >
            <TextArea placeholder='请填写家庭住址' />
          </Form.Item>
          <Form.Item
            label="附加信息"
            name="illness"
            className='w-[350px]'
          >
            <TextArea placeholder='请输入附加信息如：忌口、疾病等' />
          </Form.Item>
        </div>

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
