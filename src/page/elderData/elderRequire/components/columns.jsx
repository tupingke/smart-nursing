import { Table, Tag, Button } from 'antd';

const columns = [
    {
        title: '姓名',
        dataIndex: 'elder',
        key: 'elder',
        width: 100,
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
    {
        title: '操作',
        key: 'action',
        fixed: 'right',
        render: (_, record) => (
            <span>
                <Button variant="link" color="danger">删除</Button>
            </span>
        ),
        width: 80,
    },
];

export { columns };