import React, { useState, useEffect } from 'react';
import { Table, Button, message, DatePicker, Input } from 'antd';
import { columns } from './components/columns';
import { getElderData, getStaffElderData } from '@/api/elder';
import { timestampToTime } from '@/util/timestampToTime';
import { useAuthority } from '@/util/authority';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

export default function ElderStatistics() {
  const { Search } = Input;
  const navigate = useNavigate();
  // 数据
  const [data, setData] = useState([]);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const authority = useAuthority();
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));

  const column = [
    ...columns,
    {
      title: '操作',
      key: 'action',
      width: 100,
      fixed: 'right',
      render: (_, record) => (
        <span>
          <Button type="link" onClick={() => toData(record)}>查看统计</Button>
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
        let list = res.data.map(item => {
          return {
            ...item,
            selectData: timestampToTime(Number(item.date)).split(' ')[0],
            date: timestampToTime(Number(item.date)).split(' ')[1],
            key: item.id
          }
        });
        let data = list.filter(item => item.selectData == selectedDate);
        setList(list);
        setData(data);
        setLoading(false);
      }
    } catch (error) {
      message.error('获取数据失败');
    }
  };

  // 获取数据【员工】
  const getStaffList = async () => {
    setLoading(true);
    let accounts = JSON.parse(localStorage.getItem('user')).careElder.trim() || "";
    if (accounts) {
      accounts = accounts.split(',');
    }
    try {
      const res = await getStaffElderData({ accounts: accounts });
      if (res.code == 200 && res.message == 'success') {
        let list = res.data.map(item => {
          return {
            ...item,
            selectData: timestampToTime(Number(item.date)).split(' ')[0],
            date: timestampToTime(Number(item.date)).split(' ')[1],
            key: item.id
          }
        });
        let data = list.filter(item => item.selectData == selectedDate);
        setList(list);
        setData(data);
        setLoading(false);
      }
    } catch (error) {
      message.error('获取数据失败');
    }
  };

  const getData = () => {
    if (authority) {
      getList();
    } else {
      getStaffList();
    }
  }

  // 初始化
  useEffect(() => {
    getData();
  }, [authority]);

  // 页面跳转
  const toData = (record) => {
    console.log("查看统计");
    navigate(`/elder/data?account=${record.account}&name=${record.name}`);
  };

  // 刷新获取数据
  const refreshData = () => {
    getData();
  };

  const handleSearch = (e) => {
    const selectedDateFormatted = dayjs(e).format('YYYY-MM-DD');
    setSelectedDate(selectedDateFormatted);
    setData(list.filter(item => item.selectData == selectedDateFormatted));
  }
  
  const handleInputSearch = (e) => {
    setKeyword(e);
    setData(list.filter(item => 
      item.name.includes(e) && 
      (selectedDate ? item.selectData == selectedDate : true)
    ));
  }
  
  

  return (
    <div>
      <DatePicker onChange={handleSearch}
        className='w-[200px] mr-6'
        format={'YYYY-MM-DD'}
        defaultValue={dayjs(selectedDate, 'YYYY-MM-DD')}
      />
      <Search placeholder="请输入..."
        onSearch={handleInputSearch}
        enterButton
        className='w-[200px] mr-6'
        allowClear />
      <Button
        type="primary"
        className='mb-6'
        onClick={refreshData}>
        刷新列表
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
