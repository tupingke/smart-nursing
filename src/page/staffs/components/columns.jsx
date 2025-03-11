import { Table, Tag, Button } from 'antd';

const staffColumns = [
    {
        title: '姓名',
        dataIndex: 'name',
        key: 'name',
        width: 100,
    },
    {
        title: '账号',
        dataIndex: 'account',
        key: 'account',
        width: 150,
    },
    {
        title: '职位',
        dataIndex: 'job',
        key: 'job',
        width: 120,
    },
    {
        title: '电话',
        dataIndex: 'phone',
        key: 'phone',
        width: 150,
    },
    {
        title: '入职日期',
        dataIndex: 'enterDate',
        key: 'enterDate',
        width: 150,
    },
    {
        title: '权限',
        dataIndex: 'authority',
        key: 'authority',
        width: 100,
        render: (text, record) => {
            if (record.authority == 'admin') {
                return <Tag color="green">管理员</Tag>
            } else if (record.authority == 'staff') {
                return <Tag color="blue">员工</Tag>
            } else {
                return <Tag color="red">其他</Tag>
            }
        }
    },
    {
        title: '照顾的老人',
        dataIndex: 'careElder',
        key: 'careElder',
        width: 300,
    },
    {
        title: '状态',
        dataIndex: 'status',
        key: 'status',
        width: 150,
        render: (text, record) => {
            if (record.status == '1') {
                return <Tag color="green">正常</Tag>
            } else if (record.status == '0') {
                return <Tag color="red">离线</Tag>
            }
        }
    },
    {
        title: '操作',
        key: 'action',
        fixed: 'right',
        render: (_, record) => (
            <span>
                <Button type="link">编辑</Button>
                <Button variant="link" color="danger">删除</Button>
            </span>
        ),
        width: 200,
    },
];

export { staffColumns }