import React, { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import router from '@/router/index';

export default function App() {

  return (
    <>
      <RouterProvider router={router} >

      </RouterProvider>
    </>
  )
}
