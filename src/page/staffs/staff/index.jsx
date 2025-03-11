import React, { useState, useEffect } from 'react';
import { Table, Button } from 'antd';
import { staffColumns } from '../components/columns';
import { getStaffs } from '@/api/staffs';

export default function Staff() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  // 初始化
  useEffect(() => {
    getStaffsData();
  }, []);

  // 获取员工信息
  const getStaffsData = async () => {
    try {
      const res = await getStaffs();
      if (res.code === 200 && res.message == 'success') {
        setData(res.data);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <div className='w-full'>
        <Button type="primary" className='mb-4'>新增员工</Button>
        <Table
          columns={staffColumns}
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
