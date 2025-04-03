import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, message, Input } from 'antd';
import { staffColumns } from '../components/columns';
import { getStaffs, putStaffInfo, delStaffInfo } from '@/api/staffs';
import { getElderInfo } from '@/api/elder/index';
import { useNavigate } from 'react-router-dom';

export default function Staff() {
  const { Search } = Input;
  const [keyword, setKeyword] = useState('');
  const [list, setList] = useState([]);
  const navigate = useNavigate();
  const columns = [
    ...staffColumns,
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      render: (_, record) => (
        <span>
          <Button type="link" onClick={() => toEdit(record)}>编辑</Button>
          <Button type="link" onClick={() => resetPsw(record)}>重置密码</Button>
          <Button variant="link" color="danger" onClick={() => delData(record)}>删除</Button>
        </span>
      ),
      width: 240,
    },
  ]
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [elderInfo, setElderInfo] = useState([]);
  // 删除弹窗
  const [isModalDel, setIsModalDel] = useState(false);
  // 选择员工
  const [selectedStaff, setSelectedStaff] = useState(null);
  // 获取老人数据
  const getElderInfoData = async () => {
    setLoading(true);
    try {
      const res = await getElderInfo();
      if (res.code === 200 && res.message == 'success') {
        let elder = res.data.map(item => {
          return {
            ...item,
            key: item.id
          }
        })
        setElderInfo(elder);
      }
    } catch (error) {
      console.error(error);
    }
  }
  // 重置密码弹窗
  const [isResetModal, setIsResetModal] = useState(false);
  // 编辑
  const toEdit = (record) => {
    navigate(`/staff/add?id=${record.id}`)
  }

  // 重置密码
  const resetPsw = async (record) => {
    let phone = String(record.phone);
    let formdata = {
      id: record.id,
      name: record.name,
      account: record.account,
      job: record.job,
      phone: record.phone,
      enterDate: record.enterDate,
      authority: record.authority,
      careElder: record.careElder,
      password: phone.slice(-6),
      status: record.status,
    }
    const res = await putStaffInfo(formdata);
    if (res.code === 200 && res.message == 'success') {
      setIsResetModal(true);
    } else {
      console.error('重置密码失败');
    }
  }

  // 删除
  const delData = (record) => {
    setSelectedStaff(record);
    setIsModalDel(true);
  }
  // 确定删除
  const delStaffData = async () => {
    try {
      const res = await delStaffInfo(selectedStaff.id);
      if (res.code === 200 && res.message == 'success') {
        setIsModalDel(false);
        getStaffsData();
        setSelectedStaff(null);
        message.success('删除成功');
      }
    } catch (error) {
      message.error('删除失败');
      console.error(error);
    }
  }

  // 初始化
  useEffect(() => {
    getElderInfoData();
  }, []);

  useEffect(() => {
    getStaffsData();
  }, [elderInfo]);

  // 获取员工信息
  const getStaffsData = async () => {
    try {
      const res = await getStaffs();
      if (res.code === 200 && res.message == 'success') {
        let list = res.data.map(item => {
          let careElder1 = item.careElder.split(',');
          if (careElder1[0] == 'all' || careElder1.length == 0) {
            careElder1 = '无'
          } else {
            careElder1 = elderInfo.map(item => {
              if (careElder1.includes(item.account)) {
                return `${item.name}；`
              }
            })
          }
          return {
            ...item,
            key: item.id,
            careElder1: careElder1
          }
        })
        let data = list.filter(item => item.name.includes(keyword));
        setList(list);
        setData(data);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
    }
  }

  const handleInputSearch = (e) => {
    setKeyword(e);
    setData(list.filter(item => item.name.includes(e)));
  }

  return (
    <div>
      <div className='w-full'>
        <Search placeholder="请输入..."
          onSearch={handleInputSearch}
          enterButton
          className='w-[200px] mr-6'
          onClear={() => setKeyword('')}
          allowClear />
        <Button type="primary" className='mb-4' onClick={() => navigate('/staff/add')}>新增员工</Button>
        <Table
          columns={columns}
          dataSource={data}
          loading={loading}
          pagination={{
            defaultPageSize: 5,
          }}
          scroll={{
            x: 900,
          }}
          rowKey={(record) => record.key}
        />
      </div>
      <Modal
        width={300}
        title="密码已重置"
        open={isResetModal}
        onCancel={() => setIsResetModal(false)}
        footer={null}
      >
        <div
          className='h-[40px] flex justify-center items-center'>
          密码已重置为用户电话后六位
        </div>
      </Modal>
      <Modal width={400} title="删除员工信息" open={isModalDel} onOk={delStaffData} onCancel={() => setIsModalDel(false)}>
        <span>确定删除【{selectedStaff?.name || ''}】的信息？</span>
      </Modal>
    </div>
  )
}
