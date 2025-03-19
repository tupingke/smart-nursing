import { Table, Tag, Button } from 'antd';

const columns = [
    {
        title: '日期',
        dataIndex: 'date',
        key: 'date',
        width: 150,
    },
    {
        title: '姓名',
        dataIndex: 'name',
        key: 'name',
        width: 150,
    },
    {
        title: '账号',
        dataIndex: 'account',
        key: 'account',
        width: 150,
    },
    {
        title: '最大心率',
        dataIndex: 'maxHeart',
        key: 'maxHeart',
        width: 100,
    },
    {
        title: '最小心率',
        dataIndex: 'minHeart',
        key: 'minHeart',
        width: 100,
    },
    {
        title: '最大血氧',
        dataIndex: 'maxSpo',
        key: 'maxSpo',
        width: 100,
    },
    {
        title: '最小心率',
        dataIndex: 'minSpo',
        key: 'minSpo',
        width: 100,
    },
    {
        title: '最高体温',
        dataIndex: 'maxHeart',
        key: 'maxHeart',
        width: 100,
    },
    {
        title: '最低体温',
        dataIndex: 'maxTem',
        key: 'minTem',
        width: 100,
    },
    {
        title: '摔倒次数',
        dataIndex: 'fallStatus',
        key: 'fallStatus',
        width: 100,
    },
];

export { columns };