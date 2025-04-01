import React, { useState, useEffect } from 'react';
import { Table, Button, message } from 'antd';
import { columns } from './components/columns';
import { getElderData } from '@/api/elder';

export default function ElderStatistics() {
  // 数据
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const column = [
    ...columns,
    {
      title: '操作',
      key: 'action',
      width: 100,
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
        let data = res.data.map(item => {
          return {
            ...item,
            key: item.date
          }
        })
        setData(data);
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

  // 刷新获取数据
  const refreshData = () => {
    console.log('刷新获取数据');
  };

  return (
    <div>
      <Button
        type="primary"
        className='mb-6'
        onClick={refreshData}>
        刷新获取数据
      </Button>
      <Table
        columns={column}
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
  )
}
