import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, message } from 'antd';
import { columns } from './components/columns';
import { getElderRequir, getElderRequirByAccount, delElderRequir } from '@/api/elder/index';
import { useNavigate } from 'react-router-dom';
import { useAuthority } from '@/util/authority';


export default function ElderRequirements() {
  const navigate = useNavigate();
  const authority = useAuthority();
  // 删除弹窗
  const [isModalDel, setIsModalDel] = useState(false);
  // 消息提示
  const [messageApi, messageApiHolder] = message.useMessage();
  const [delId, setDelId] = useState('');

  const [loading, setLoading] = useState(false);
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
    if (authority) {
      getElderRequirData();
    } else {
      getStaffElderRequirData();
    }
  }, [authority]);

  // 获取需求信息【管理员】
  const getElderRequirData = async () => {
    setLoading(true);
    try {
      const res = await getElderRequir();
      if (res.code === 200 && res.message == 'success') {
        let data = res.data.map(item => {
          return {
            ...item,
            key: item.id
          }
        })
        setData(data);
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
        let data = res.data.map(item => {
          return {
            ...item,
            key: item.id
          }
        })
        setData(data);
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
        messageApi.open({
          type: 'success',
          content: '删除成功',
        });
        await getElderRequirData();
        setIsModalDel(false);
      }
    } catch (error) {
      messageApi.open({
        type: 'error',
        content: '删除失败',
      });
      console.error(error);
    }
  }

  // 弹窗取消
  const handleDelCancel = () => {
    setIsModalDel(false);
  };

  return (
    <div>
      {messageApiHolder}
      <div className='w-full'>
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
