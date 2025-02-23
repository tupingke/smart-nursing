import React from 'react'
import './index.css'

export default function Error() {
  return (
    <>
      <div className="errorPage">
        <div className='errorPageNum'>404</div>
        <div className='errorPageInfo'>PAGE NOT FOUND</div>
        <br />
        <button onClick={() => location.href='/'}>返回登录</button>
      </div>
    </>
  )
}
