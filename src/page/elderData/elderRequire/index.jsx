import React, { useState, useEffect } from 'react';
import { Table, Button } from 'antd';
import { columns } from './components/columns';
import { getElderRequir } from '@/api/elder/index';
import { useNavigate } from 'react-router-dom';


export default function ElderRequirements() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  // 初始化
  useEffect(() => {
    getElderRequirData();
  }, []);

  // 获取需求信息
  const getElderRequirData = async () => {
    try {
      const res = await getElderRequir();
      if (res.code === 200 && res.message == 'success') {
        setData(res.data);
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

  return (
    <div>
      <div className='w-full'>
        <Button type="primary" className='mb-4' onClick={toAddMsg}>新增老人需求</Button>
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
