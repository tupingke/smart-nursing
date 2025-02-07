import React from 'react';
import './index.scss';
import LeftMenu from '@/components/LeftMenu';
import TopMenu from '@/components/TopMenu';
import Content from '@/components/Content';


export default function Layout() {
  return (
    <div className='my-layout'>
      <div className="my-left">
        <LeftMenu />
      </div>
      <div className="my-right">
        <div className="my-top">
          <TopMenu />
        </div>
        <div className="my-content">
          <div className='my-content-box'>
            <Content />
          </div>
        </div>
      </div>
    </div>
  )
}
