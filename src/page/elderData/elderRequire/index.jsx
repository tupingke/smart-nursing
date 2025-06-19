import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, message, Input } from 'antd';
import { columns } from './components/columns';
import { getElderRequir, getElderRequirByAccount, delElderRequir } from '@/api/elder/index';
import { useNavigate } from 'react-router-dom';
import { useAuthority } from '@/util/authority';


export default function ElderRequirements() {
  const { Search } = Input;
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const authority = useAuthority();
  // 删除弹窗
  const [isModalDel, setIsModalDel] = useState(false);
  const [delId, setDelId] = useState('');

  const [loading, setLoading] = useState(false);
  const [list, setList] = useState([]);
  const [data, setData] = useState([]);
  const column = [
    ...columns,
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      render: (_, record) => (
        <span>
          <Button variant="link" color="danger" onClick={() => delMsg(record)}>删除</Button>
        </span>
      ),
      width: 80,
    },
  ];


  // 初始化
  useEffect(() => {
    console.log('authority', authority);
    if (authority) {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [authority]);

  useEffect(() => {
    console.log('isAdmin', isAdmin);
    if (isAdmin) {
      getElderRequirData();
    } else {
      getStaffElderRequirData();
    }
  }, [isAdmin]);

  // 获取需求信息【管理员】
  const getElderRequirData = async () => {
    setLoading(true);
    try {
      const res = await getElderRequir();
      if (res.code === 200 && res.message == 'success') {
        let list = res.data.map(item => {
          return {
            ...item,
            key: item.id
          }
        })
        let data1 = list.filter(item => item.elder.includes(keyword));
        setList(list);
        setData(data1);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
    }
  }

  // 获取需求信息【员工】
  const getStaffElderRequirData = async () => {
    let accounts = JSON.parse(localStorage.getItem('user')).careElder.trim() || "";
    if (accounts) {
      accounts = accounts.split(',');
    }
    setLoading(true);
    try {
      const res = await getElderRequirByAccount({ accounts: accounts });
      if (res.code === 200 && res.message == 'success') {
        let list = res.data.map(item => {
          return {
            ...item,
            key: item.id
          }
        })
        let data1 = list.filter(item => item.elder.includes(keyword));
        setList(list);
        setData(data1);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
    }
  }

  // 页面跳转新增
  const toAddMsg = () => {
    navigate('/elder/add_msg')
  }

  // 删除
  const delMsg = (record) => {
    if (record && record.id) {
      setDelId(record.id);
      setIsModalDel(true);
    } else {
      console.error("ERROR", record);
    }
  }


  // 弹窗确定
  const delMsgData = async () => {
    try {
      const res = await delElderRequir(delId);
      if (res.code === 200 && res.message == 'success') {
        message.success('删除成功');
        if (isAdmin) {
          getElderRequirData();
        } else {
          getStaffElderRequirData();
        }
        setIsModalDel(false);
      }
    } catch (error) {
      message.error('删除失败');
      console.error(error);
    }
  }

  // 弹窗取消
  const handleDelCancel = () => {
    setIsModalDel(false);
  };

  const handleInputSearch = (e) => {
    setKeyword(e);
    setData(list.filter(item => item.elder.includes(e)));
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
        <Button type="primary" className='mb-4' onClick={toAddMsg}>新增老人需求</Button>
        <Table
          columns={column}
          dataSource={data}
          loading={loading}
          scroll={{
            x: 900,
          }}
          pagination={{
            defaultPageSize: 5,
          }}
          rowKey={(record) => record.key}
        />
      </div>
      <Modal width={400} title="删除消息" open={isModalDel} onOk={delMsgData} onCancel={handleDelCancel}>
        <span>确定删除这条消息？</span>
      </Modal>
    </div>
  )
}
