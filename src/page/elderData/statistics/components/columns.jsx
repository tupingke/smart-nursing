import { Tag } from 'antd';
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
        title: '心率',
        dataIndex: 'heart',
        key: 'heart',
        width: 100,
    },
    {
        title: '血氧',
        dataIndex: 'spo2',
        key: 'spo2',
        width: 100,
    },
    {
        title: '体温',
        dataIndex: 'tem',
        key: 'tem',
        width: 100,
    },
    {
        title: '摔倒',
        dataIndex: 'fallStatus',
        key: 'fallStatus',
        width: 100,
        render: (fallStatus) => {
            if (fallStatus == 1) {
                return <Tag color="red">异常</Tag>
            } else if (fallStatus == 0) {
                return <Tag color="green">正常</Tag>
            } else {
                return <Tag color="red">无状态</Tag>
            }
        },
    },
];

export { columns };