import React, { useState, useEffect } from 'react';
import { Table, Button, message } from 'antd';
import { adminColumns, staffColumns } from './components/columns';
import { getElderInfo, getElderInfoByAccounts, delElder } from '@/api/elder/index';
import { useAuthority } from '@/util/authority';
import { useNavigate } from 'react-router-dom';

export default function ElderInformation() {
  const navigate = useNavigate();
  const authority = useAuthority();
  const [loading, setLoading] = useState(true);
  const [elderInfo, setElderInfo] = useState([]);

  // 表格列
  const adminColumn = [
    ...adminColumns,
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      render: (_, record) => (
        <span>
          <Button type="link" onClick={() => toDataInfo(record)}>查看数据</Button>
          <Button type="link" onClick={() => toEditElder(record)}>编辑</Button>
          <Button variant="link" color="danger" onClick={() => deleteData(record)}>删除</Button>
        </span>
      ),
      width: 240,
    },
  ];

  const toEditElder = (record) => {
    navigate(`/elder/add?account=${record.account}&name=${record.name}`);
  }

  // 跳转页面
  const toDataInfo = (record) => {
    navigate(`/elder/data?account=${record.account}&name=${record.name}`);
  }

  // 初始化
  useEffect(() => {
    if (authority) {
      getElderInfoData();
    } else {
      getStaffElderInfoData();
    }
  }, []);

  // 初始化
  useEffect(() => {
    getData();
  }, [authority]);

  const getData = () => {
    if (authority) {
      getElderInfoData();
    } else {
      getStaffElderInfoData();
    }
  }


  // 获取老人数据
  const getElderInfoData = async () => {
    setLoading(true);
    try {
      const res = await getElderInfo();
      if (res.code === 200 && res.message == 'success') {
        let data = res.data.map(item => {
          return {
            ...item,
            key: item.id
          }
        })
        setElderInfo(data);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
    }
  }

  // 获取老人数据【员工】
  const getStaffElderInfoData = async () => {
    let accounts = JSON.parse(localStorage.getItem('user')).careElder.trim() || "";
    setLoading(true);
    try {
      const res = await getElderInfoByAccounts({ accounts: [accounts] });
      if (res.code === 200 && res.message == 'success') {
        setElderInfo(res.data);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
    }
  }

  // 删除老人信息
  const deleteData = async (record) => {
    console.log(record);
    // try {
    //   const res = await delElder(record.id);
    //   if (res.code === 200 && res.message == 'success') {
    //     message.success('删除成功');
    //     getData();
    //   }
    // } catch (error) {
    //   console.error(error);
    // }
  }

  return (
    <div>
      <div className='w-full'>
        {
          authority && <Button
            type="primary"
            className='mb-6'
            onClick={() => navigate('/elder/add')}>
            新增老人信息
          </Button>
        }
        <Table
          columns={authority ? adminColumn : staffColumns}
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
