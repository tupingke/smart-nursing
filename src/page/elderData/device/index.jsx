import React, { useState, useEffect } from 'react';
import { Table, Button, message, Input, Modal } from 'antd';
import { columns } from './components/colmuns';
import { getDeviceInfo, getWebDeviceInfo, delDevice } from '@/api/device/index';
import { useNavigate } from 'react-router-dom';

export default function Device() {
    const { Search } = Input;
    const [keyword, setKeyword] = useState('');
    const [list, setList] = useState([]);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [deivceInfo, setDeivceInfo] = useState([]);
    // 删除弹窗
    const [isModalDel, setIsModalDel] = useState(false);
    // 选择老人
    const [selected, setSelected] = useState(null);
    const column = [
        ...columns,
        {
            title: '操作',
            key: 'action',
            fixed: 'right',
            render: (_, record) => (
                <span>
                    <Button type="link" onClick={() => toEditDeivce(record)}>编辑</Button>
                    <Button variant="link" color="danger" onClick={() => delData(record)}>删除</Button>
                </span>
            ),
            width: 240,
        },
    ];

    // 编辑
    const toEditDeivce = (record) => {
        navigate(`/elder/addDevice?account=${record.account}&name=${record.elderName}`);
    };

    // 删除
    const delData = (record) => {
        setSelected(record);
        setIsModalDel(true);
    };

    // 获取设备数据列表
    const getList = async () => {
        setLoading(true);
        try {
            const res = await getDeviceInfo();
            const res1 = await getWebDeviceInfo();
            if (res1.message == 'success' && res.message == 'success') {
                let list = res.data.map(item => {
                    // let match = res1.data.find(item1 => item.account === item1.account);
                    // if (match) {
                    return {
                        ...item,
                        deviceName: item.deviceName,
                        // deviceName: `${item.deviceName}/${match.deviceName}`,
                        key: item.account
                    };
                    // }
                });
                // }).filter(item => item !== undefined);
                let data = list.filter(item => item.elderName.includes(keyword));
                setList(list);
                setDeivceInfo(data);
                setLoading(false);
            }
        } catch (error) {
            message.error('获取设备列表失败');
        }
    };

    useEffect(() => {
        getList();
    }, []);

    const handleInputSearch = (e) => {
        setKeyword(e);
        setDeivceInfo(list.filter(item => item.elderName.includes(e)));
    }

    const delDeviceData = async () => {
        console.log(selected.id);
        try {
            const res = await delDevice(selected.id);
            if (res.code === 200) {
                message.success('删除成功');
                getList();
                setIsModalDel(false);
            }
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div>
            <div className='w-full'>
                <Search placeholder="请输入..."
                    onSearch={handleInputSearch}
                    enterButton
                    className='w-[200px] mr-6 mb-4'
                    onClear={() => setKeyword('')}
                    allowClear />
                <Button
                    type="primary"
                    className='mb-6'
                    onClick={() => navigate('/elder/addDevice')}>
                    新增设备绑定
                </Button>
                <Table
                    columns={column}
                    dataSource={deivceInfo}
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
            <Modal width={400} title="删除老人设备" open={isModalDel} onOk={delDeviceData} onCancel={() => setIsModalDel(false)}>
                <span>确定删除设备【{selected?.deviceName || ''}】？</span>
            </Modal>
        </div>
    )
}
