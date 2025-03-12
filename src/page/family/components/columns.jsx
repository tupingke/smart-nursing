import { Button } from 'antd';
import { putFamily } from '@/api/family';

// 重置密码
const handleResetPassword = async (record, setIsShowModal) => {
    let phone = String(record.phone);
    let psw = phone.slice(-6);

    let form = {
        ...record,
        password: psw,
    }
    console.log('重置密码的家属信息:', form);
    try {
        const res = await putFamily(form);
        if (res.code === 200 && res.message == 'success') {
            setIsShowModal(true);
        } else {
            console.error('重置密码失败');
        }
    } catch (error) {
        console.error(error);
    }
};

const columns = (setIsShowModal) => [
    {
        title: '家属姓名',
        dataIndex: 'memberName',
        key: 'memberName',
        width: 100,
    },
    {
        title: '家属账号',
        dataIndex: 'account',
        key: 'account',
        width: 150,
    },
    {
        title: '老人姓名',
        dataIndex: 'associatedOld',
        key: 'associatedOld',
        width: 150,
    },
    {
        title: '家属电话',
        dataIndex: 'phone',
        key: 'phone',
        width: 200,
    },
    {
        title: '家庭地址',
        dataIndex: 'address',
        key: 'address',
        width: 300,
    },
    {
        title: '操作',
        key: 'action',
        fixed: 'right',
        render: (_, record) => (
            <span>
                <Button
                    type="link"
                    onClick={() => handleResetPassword(record, setIsShowModal)}
                >
                    重置密码
                </Button>
            </span>
        ),
        width: 100,
    },
];

export { columns };
