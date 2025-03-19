import { Table, Tag, Button } from 'antd';

const columns = [
    {
        title: '姓名',
        dataIndex: 'elder',
        key: 'elder',
        width: 150,
    },
    {
        title: '账号',
        dataIndex: 'account',
        key: 'account',
        width: 150,
    },
    {
        title: '日期',
        dataIndex: 'date',
        key: 'date',
        width: 150,
    },
    {
        title: '内容',
        dataIndex: 'requirement',
        key: 'requirement',
        width: 300,
    },
];

export { columns };