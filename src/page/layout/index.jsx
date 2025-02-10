import { React, useState, useEffect } from 'react';
import './index.scss';
import LeftMenu from '@/components/LeftMenu';
import TopMenu from '@/components/TopMenu';
import Content from '@/components/Content';
import { useMatches } from 'react-router-dom';
import Home from '@/page/home';


export default function Layout() {

  const [url, setUrl] = useState('/young');
  const matchs = useMatches();

  useEffect(() => {
    setUrl(matchs[0].pathname);
  }, [matchs]);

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
          {
            url === '/young' ?
              <div className='my-home'>
                <Home />
              </div> :
              <div className='my-content-box'>
                <Content />
              </div>
          }
        </div>
      </div>
    </div>
  )
}
