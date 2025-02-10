import { React, useEffect, useState } from 'react';
import { Button, Card } from 'antd';
import people from "@/assets/icons/home-people.svg";
import staff from "@/assets/icons/home-staff.svg";
import line from "@/assets/icons/home-line.svg";
import welcome from "@/assets/icons/home-wel.svg";
export default function Home() {

    const [topList, setTopList] = useState([
        {
            icon: welcome,
            title:'你好呀！小天才',
            count:'欢迎登录'
        },
        {
            icon: staff,
            title:'员工数量(人)',
            count:25
        },
        {
            icon: line,
            title:'在线人数(人)',
            count:5
        },
        {
            icon: people,
            title:'老人数量(人)',
            count:25
        },
    ]);

    return (
        <div>
            <div className='w-full h-full flex justify-between flex-wrap'>
                {topList.map((item,index) => {
                    return (
                        <Button key={index} className='w-[240px] h-[100px] flex items-center bg-[#fff] p-6 rounded-md'>
                            <div className='w-full flex items-center justify-between'>
                                <img src={item.icon} width={60} alt={item.name || '图标'} />
                                <div>
                                    <p className='text-[#767f7f]'>{item.title}</p>
                                    <p className='text-[#808181] font-bold'>{item.count}</p>
                                </div>
                            </div>
                        </Button>
                    )
                })}
            </div>
        </div>
    )
}
