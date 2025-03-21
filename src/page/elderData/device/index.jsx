import React, { useState, useEffect } from 'react';
import { Table, Button, message } from 'antd';
import { columns } from './components/colmuns';
import { getDeviceInfo } from '@/api/elder/index';
import { useNavigate } from 'react-router-dom';

export default function Device() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [deivceInfo, setDeivceInfo] = useState([]);
    const column = [
        ...columns,
        {
            title: '操作',
            key: 'action',
            fixed: 'right',
            render: (_, record) => (
                <span>
                    <Button type="link" onClick={() => toEditDeivce(record)}>编辑</Button>
                    {/* <Button variant="link" color="danger" onClick={() => delData(record)}>删除</Button> */}
                </span>
            ),
            width: 240,
        },
    ];

    // 编辑
    const toEditDeivce = (record) => {
        navigate(`/elder/addDevice?account=${record.account}&name=${record.elderName}`);
    };

    // 获取设备数据列表
    const getList = async () => {
        setLoading(true);
        try {
            const res = await getDeviceInfo();
            if (res.code == 200 && res.message == 'success') {
                let data = res.data.map(item => {
                    return {
                      ...item,
                      key: item.id
                    }
                  })
                setDeivceInfo(data);
                setLoading(false);
            }
        } catch (error) {
            message.error('获取设备列表失败');
        }
    };

    // // 删除
    // const delData = (record) => {
    //     console.log(record);
    // }

    useEffect(() => {
        getList();
    }, []);

    return (
        <div>
            <div className='w-full'>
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
                    scroll={{
                        x: 900,
                    }}
                    rowKey={(record) => record.key}
                />
            </div>
        </div>
    )
}
