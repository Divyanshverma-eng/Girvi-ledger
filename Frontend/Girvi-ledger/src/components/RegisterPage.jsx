import React from 'react'
import Sidebar from './Sidebar'
import RegisterContent from './RegisterContent'

const RegisterPage = () => {
  return (
    <div className='w-full flex flex-row h-screen '>
      <Sidebar/>
      <RegisterContent/>
    </div>
  )
}

export default RegisterPage

