import React, { useState, useEffect } from 'react';
import { Table, Modal, Input } from 'antd';
import { getFamily } from '@/api/family';
import { columns } from '../components/columns';

export default function Family() {
  const { Search } = Input;
  const [keyword, setKeyword] = useState('');
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isShowModal, setIsShowModal] = useState(false);

  // 初始化数据
  useEffect(() => {
    getFamilyData();
  }, []);

  // 获取家属信息
  const getFamilyData = async () => {
    try {
      const res = await getFamily();
      if (res.code === 200 && res.message === 'success') {
        let list = res.data.map(item => {
          return {
            ...item,
            key: item.id
          }
        })
        let data = list.filter(item => item.associatedOld.includes(keyword));
        setList(list);
        setData(data);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleInputSearch = (e) => {
    setKeyword(e);
    setData(list.filter(item => item.associatedOld.includes(e)));
  }

  return (
    <div>
      <Modal
        width={300}
        title="密码已重置"
        open={isShowModal}
        onCancel={() => setIsShowModal(false)}
        footer={null}
      >
        <div
          className='h-[40px] flex justify-center items-center'>
          密码已重置为用户电话后六位
        </div>
      </Modal>
      <Search placeholder="请输入..."
        onSearch={handleInputSearch}
        enterButton
        className='w-[200px] mr-6 mb-4'
        onClear={() => setKeyword('')}
        allowClear />
      <Table
        columns={columns(setIsShowModal)}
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
  );
}
