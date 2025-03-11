import React, { useState, useEffect } from 'react';
import { Table, Button } from 'antd';
import { adminColumns, staffColumns } from './components/columns';
import { getElderInfo } from '@/api/elder/index';
import { useAuthority } from '@/util/authority';


export default function ElderInformation() {
  const authority = useAuthority();
  const [loading, setLoading] = useState(true);
  const [elderInfo, setElderInfo] = useState([]);
  // 初始化
  useEffect(() => {
    getElderInfoData();
  }, []);

  // 获取老人数据
  const getElderInfoData = async () => {
    setLoading(true);
    try {
      const res = await getElderInfo();
      console.log("老人数据：", res);
      if (res.code === 200) {
        setElderInfo(res.data);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <div className='w-full'>
        <Button type="primary" className='mb-6'>新增老人信息</Button>
        <Table
          columns={authority ? adminColumns : staffColumns}
          dataSource={elderInfo}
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
