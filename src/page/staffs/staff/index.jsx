import React, { useState, useEffect } from 'react';
import { Table, Button } from 'antd';
import { staffColumns } from '../components/columns';
import { getStaffs } from '@/api/staffs';
import { useNavigate } from 'react-router-dom';

export default function Staff() {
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

  // 编辑
  const toEdit = (record) => {
    navigate(`/staff/add?id=${record.id}`)
  }

  // 重置密码
  const resetPsw=(record)=>{
    console.log("重置密码",record);
  }

  // 删除
  const delData = (record) => {
    console.log("删除",record);
  }

  // 初始化
  useEffect(() => {
    getStaffsData();
  }, []);

  // 获取员工信息
  const getStaffsData = async () => {
    try {
      const res = await getStaffs();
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

  return (
    <div>
      <div className='w-full'>
        <Button type="primary" className='mb-4' onClick={() => navigate('/staff/add')}>新增员工</Button>
        <Table
          columns={columns}
          dataSource={data}
          loading={loading}
          scroll={{
            x: 900,
          }}
          rowKey={(record) => record.key}
        />
      </div>
    </div>
  )
}
