import React, { useState, useEffect } from 'react';
import { Table, Button, message } from 'antd';
import { columns } from './components/columns';
import { useNavigate } from 'react-router-dom';
import { getElderData } from '@/api/elder';

export default function ElderStatistics() {
  const navigate = useNavigate();
  // 数据
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const column = [
    ...columns,
    {
      title: '操作',
      key: 'action',
      width:100,
      fixed: 'right',
      render: (_, record) => (
        <span>
          <Button type="link" onClick={() => toData(record)}>查看详情</Button>
        </span>
      ),
    }
  ];

  // 获取数据
  const getList = async () => {
    setLoading(true);
    try {
      const res = await getElderData();
      if (res.code == 200 && res.message == 'success') {
        setData(res.data);
        setLoading(false);
      }
    } catch (error) {
      message.error('获取数据失败');
    }
  };

  useEffect(() => {
    getList();
  }, []);

  // 页面跳转
  const toData = (record) => {
    console.log(record);
    // navigate(`/elder/data?account=${record.account}&name=${record.name}`);
  };

  return (
    <div>
      <Table
        columns={column}
        dataSource={data}
        loading={loading}
        scroll={{
          x: 900,
        }}
        rowKey="key"
      />
    </div>
  )
}
