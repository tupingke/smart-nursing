// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
//引入全局样式文件
import './index.css'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN';
import 'tailwindcss/tailwind.css'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <ConfigProvider locale={zhCN}>
    <App />
  </ConfigProvider>
  // </StrictMode>,
)
