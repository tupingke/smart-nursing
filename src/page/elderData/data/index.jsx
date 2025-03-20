import React, { useState, useEffect } from 'react';
import { Form, Button, Input, Select, message } from 'antd';
import { LeftCircleTwoTone } from '@ant-design/icons';
export default function ElderData() {
  const [messageApi, messageApiHolder] = message.useMessage();
  return (
    <div>
      {messageApiHolder}
      <div
        className='w-[60px] flex justify-start items-center cursor-pointer'
        onClick={() => { window.history.back() }}>
        <LeftCircleTwoTone className='text-[18px] mr-2' />
        <span className='text-[#8dbeff] text-[16px] border-b border-[#8dbeff]'>返回</span>
      </div>
      <div className='mt-[20px]'>
        数据
      </div>
    </div>
  )
}
