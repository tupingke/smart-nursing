import React, { useState, useEffect } from 'react';
import { Table, Button, message, Modal, Input } from 'antd';
import { adminColumns, staffColumns } from './components/columns';
import { getElderInfo, getElderInfoByAccounts, delElder } from '@/api/elder/index';
import { getStaffs, putStaffInfo } from '@/api/staffs';
import { getStaffFamily, delFamily } from '@/api/family';
import { getRooms, putRoom } from '@/api/room/index';
import { useAuthority } from '@/util/authority';
import { useNavigate } from 'react-router-dom';

export default function ElderInformation() {
  const { Search } = Input;
  const navigate = useNavigate();
  const authority = useAuthority();
  const [loading, setLoading] = useState(true);
  const [elderInfo, setElderInfo] = useState([]);
  const [list, setList] = useState([]);
  const [keyword, setKeyword] = useState('');
  // 删除弹窗
  const [isModalDel, setIsModalDel] = useState(false);
  // 选择老人
  const [selectedElder, setSelectedElder] = useState(null);
  // 员工列表
  const [staffList, setStaffList] = useState([]);
  // 房间列表
  const [roomRecord, setRoomRecord] = useState([]);
  const [familyId, setFamilyId] = useState(null);
  // 获取房间列表
  const getRoomsList = async () => {
    try {
      const res = await getRooms();
      if (res.code === 200 && res.message == 'success') {
        setRoomRecord(res.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // 表格列
  const adminColumn = [
    ...adminColumns,
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      render: (_, record) => (
        <span>
          <Button type="link" onClick={() => toDataInfo(record)}>查看统计</Button>
          <Button type="link" onClick={() => toEditElder(record)}>编辑</Button>
          <Button variant="link" color="danger" onClick={() => deleteData(record)}>删除</Button>
        </span>
      ),
      width: 240,
    },
  ];

  const staffColumn = [
    ...staffColumns,
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      render: (_, record) => (
        <span>
          <Button type="link" onClick={() => toDataInfo(record)}>查看统计</Button>
        </span>
      ),
      width: 240,
    },
  ];

  // 员工列表
  const getStaffsList = async () => {
    const res = await getStaffs();
    if (res.code === 200) {
      setStaffList(res.data);
    }
  };

  // 修改员工
  const editStaff = async (record) => {
    try {
      const res = await putStaffInfo(record);
    } catch (error) {
      console.error(error);
    }
  }


  const toEditElder = (record) => {
    navigate(`/elder/add?account=${record.account}&name=${record.name}`);
  }

  // 跳转页面
  const toDataInfo = (record) => {
    navigate(`/elder/data?account=${record.account}&name=${record.name}`);
  }

  // 初始化
  useEffect(() => {
    setLoading(true);
    getStaffsList();
    getElderInfoData();
    getRoomsList();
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
    try {
      const res = await getElderInfo();
      if (res.code === 200 && res.message == 'success') {
        let list = res.data.map(item => {
          return {
            ...item,
            key: item.id
          }
        })
        setList(list);
        let data = list.filter(item => item.name.includes(keyword));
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
    if (accounts) {
      accounts = accounts.split(',');
    }
    const res = await getElderInfoByAccounts({ accounts: accounts });
    if (res.code === 200 && res.message == 'success') {
      let list = res.data.map(item => {
        return {
          ...item,
          key: item.id
        }
      })
      setList(list);
      let data = list.filter(item => item.name.includes(keyword));
      setElderInfo(data);
      setLoading(false);
    }
  }

  const delFamilyByid = async (id) => {
    try {
      const res = await delFamily(id);
      if (res.code === 200 && res.message == 'success') {
        message.success('删除成功');
      }
    } catch (error) {
      console.error(error);
    }
  }

  // 删除老人信息
  const deleteData = async (record) => {
    setSelectedElder(record);
    setIsModalDel(true);
  }
  // 确定删除
  const delElderData = async () => {
    let staff = staffList.filter(item => item.careElder.includes(selectedElder.account));

    let careElder;
    let staffRecord;
    if (staff.length > 0) {
      careElder = staff[0].careElder?.split(',').filter(item => item != selectedElder.account);
      staffRecord = {
        ...staff[0],
        careElder: careElder.join(',')
      }
    }
    let room = roomRecord.filter((item) => item.room == selectedElder.room);

    try {
      const res = await delElder(selectedElder.id);
      if (res.code === 200 && res.message == 'success') {
        if (room.length > 0) {
          let roomRecord1 = {
            id: room[0].id,
            room: room[0].room,
            bedNum: room[0].bedNum,
            elderNum: room[0]?.elderNum - 1,
          }
          delFamilyByid(familyId);
          await putRoom(roomRecord1);
          let res1 = await getStaffFamily({ accounts: [selectedElder.account] });
          delFamilyByid(res1.data[0].id);
        }
        if (careElder) {
          editStaff(staffRecord)
        }
        message.success('删除成功');
        getData();
        setSelectedElder({});
        setIsModalDel(false);
      }
    } catch (error) {
      console.error(error);
    }
  }

  const handleInputSearch = (e) => {
    setKeyword(e);
    setElderInfo(list.filter(item => item.name.includes(e)));
  }

  return (
    <div>
      <div className='w-full'>
        <Search placeholder="请输入..."
          onSearch={handleInputSearch}
          enterButton
          className='w-[200px] mr-6 mb-6'
          onClear={() => setKeyword('')}
          allowClear />
        {
          authority && <Button
            type="primary"
            className='mb-6'
            onClick={() => navigate('/elder/add')}>
            新增老人信息
          </Button>
        }
        <Table
          columns={authority ? adminColumn : staffColumn}
          dataSource={elderInfo}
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
      <Modal width={400} title="删除老人信息" open={isModalDel} onOk={delElderData} onCancel={() => setIsModalDel(false)}>
        <span>确定删除【{selectedElder?.name || ''}】的信息？</span>
      </Modal>
    </div>
  )
}
