import {Button ,Modal} from 'antd';

import React from 'react'
const adminColumns = [
  {
    title: '姓名',
    dataIndex: 'name',
    key: 'name',
    width: 100,
  },
  {
    title: '年龄',
    dataIndex: 'age',
    key: 'age',
    width: 60,
  },
  {
    title: '疾病',
    dataIndex: 'illness',
    key: 'illness',
    width: 200,
  },
  {
    title: '房间号',
    dataIndex: 'room',
    key: 'room',
    width: 100,
  },
  {
    title: '入院时间',
    dataIndex: 'enterDay',
    key: 'enterDay',
    width: 120,
  },
  {
    title: '护士名',
    dataIndex: 'nurse',
    key: 'nurse',
    width: 100,
  },
  {
    title: '护士电话',
    dataIndex: 'nursePhone',
    key: 'nursePhone',
    width: 150,
  },
  {
    title: '家属名',
    dataIndex: 'familyName',
    key: 'familyName',
    width: 100,
  },
  {
    title: '家属电话',
    dataIndex: 'familyPhone',
    key: 'familyPhone',
    width: 150,
  },
  {
    title: '家庭地址',
    dataIndex: 'address',
    key: 'address',
    width: 280,
  },
  {
    title: '操作',
    key: 'action',
    fixed: 'right',
    render: (_, record) => (
      <span>
        <Button type="link">数据详情</Button>
        <Button type="link">编辑</Button>
        <Button variant="link" color="danger">删除</Button>
      </span>
    ),
    width: 240,
  },
];
const staffColumns = [
  {
    title: '姓名',
    dataIndex: 'name',
    key: 'name',
    width: 100,
  },
  {
    title: '年龄',
    dataIndex: 'age',
    key: 'age',
    width: 80,
  },
  {
    title: '房间号',
    dataIndex: 'room',
    key: 'room',
    width: 100,
  },
  {
    title: '入院时间',
    dataIndex: 'enterDay',
    key: 'enterDay',
    width: 120,
  },
  {
    title: '家属名',
    dataIndex: 'familyName',
    key: 'familyName',
    width: 100,
  },
  {
    title: '家属电话',
    dataIndex: 'familyPhone',
    key: 'familyPhone',
    width: 150,
  },
  {
    title: '家庭地址',
    dataIndex: 'address',
    key: 'address',
    width: 280,
  },
];
export default function columns() {
  return (
    <div>columns</div>
  )
}


export { adminColumns, staffColumns }