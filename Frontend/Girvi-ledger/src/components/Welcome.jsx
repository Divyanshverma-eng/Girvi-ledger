import React from 'react'
import Login from './Login'
import Signup from './Signup'

const SubmitHandler=()=>{
  console.log("submit")
}

const Welcome = () => {
  return (
    <div className="bg-gradient-to-t from-blue-900 to-blue-300 min-h-screen flex items-center justify-center ">
      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-10">
        <Signup  SubmitHandler={SubmitHandler}/>
        <Login SubmitHandler={SubmitHandler}/> 

      </div>
    </div>
  )
}

export default Welcome
