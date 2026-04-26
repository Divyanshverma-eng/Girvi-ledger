import React, { useState } from 'react'
import  axios from 'axios';
import image from "./pngimage.png";
import { FaLock, FaPhone ,FaEnvelope, FaUser} from "react-icons/fa"; 
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const[formData,setFormData] =useState({fullname:"",email:"",password:"",phoneNmbr:""})
  const[loading,setLoading]=useState(false);
  const[error,setError]=useState("");
  const navigate= useNavigate();

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }

  const submitHandler=async(e)=>{
    e.preventDefault();
    setError("");
    setLoading(true);
    try{
      const res = await axios.post(
        "http://localhost:3000/users/register",
        formData,
        {withCredentials:true}
      )
     
      navigate("/record",{
        state:{
          fullname:formData.fullname,
          email:formData.email  
        }
      })
       setTimeout(() => {
        alert(res.data.message)
      }, 100);
      
    }catch(err){
      setError(err.response?.data?.message||"Something went wrong")
    }finally{
      setLoading(false)
    }
  }
  return (

    
    
     <>
           {/* LOGIN CARD */}
                  <div className="  relative bg-gradient-to-b from-blue-400 to-blue-50 rounded-2xl shadow-2xl w-full md:w-1/2 pt-20 pb-6 px-6 flex flex-col items-center">
          
                    {/* Image  */}
                    <div className="absolute -top-30 ">
                      <img src={image} alt="logo" className="h-60 object-contain" />
                    </div>
          
                    {/* Content */}
                    <h1 className=" font-bold mt-4 text-4xl text-blue-900">Sign Up</h1>
                    <p className=" text-center mt-2 text-blue-900">
                      Create your new account
                    </p>
              
                     {/* fullname input field */}
                    <div className="flex flex-col gap-2  mt-10 w-full  p-3 bg-blue-100 rounded shadow-2xl ">
                     <div className="flex flex-row gap-2">
                       <FaUser className="transform scale-x-[-1] text-blue-900" size={30} />
                       <h3 className=" text-blue-900 font-bold text-xl">Fullname</h3></div>
                      <input  className="font-medium text-xl ml-10 border px-3 py-1 border-blue-200  bg-blue-50 rounded"type="text" name="fullname" placeholder="Enter your fullname"
                      value={formData.fullname}
                      onChange={handleChange} />
                    </div>
          
                     {/*  email input field */}
                    <div className="flex flex-col gap-2  mt-10 w-full  p-3 bg-blue-100 rounded shadow-2xl ">
                     <div className="flex flex-row gap-2">
                       <FaEnvelope className="transform scale-x-[-1] text-blue-900" size={30} />
                       <h3 className=" text-blue-900 font-bold text-xl">Email</h3></div>
                      <input  className="font-medium text-xl ml-10 border px-3 py-1 border-blue-200  bg-blue-50 rounded"type="email" name="email" placeholder="Enter your email"
                       value={formData.email}
                      onChange={handleChange} />
                    </div>
          
                    {/*  phone number input field */}
                     <div className="flex flex-col gap-2  mt-10 w-full  p-3 bg-blue-100 rounded shadow-2xl ">
                     <div className="flex flex-row gap-2">
                       <FaPhone className="transform scale-x-[-1] text-blue-900" size={30} />
                       <h3 className=" text-blue-900 font-bold text-xl">Phone Number</h3></div>
                      <input  className="font-medium text-xl ml-10 border px-3 py-1 border-blue-200  bg-blue-50 rounded"type="tel" name="phoneNmbr" placeholder="Enter your phone number"
                       value={formData.phoneNmbr}
                      onChange={handleChange} />
                    </div>

                    {/*  password input field */}
                    <div className="flex flex-col gap-2  mt-10 w-full  p-3 bg-blue-100 rounded shadow-2xl ">
                     <div className="flex flex-row gap-2">
                       <FaLock className="transform scale-x-[-1] text-blue-900" size={30} />
                       <h3 className=" text-blue-900 font-bold text-xl">Password</h3></div>
                      <input  className="font-medium text-xl ml-10 border px-3 py-1 border-blue-200  bg-blue-50 rounded"type="password" name="password" placeholder="Enter your password" 
                       value={formData.password}
                      onChange={handleChange}/>
                    </div>

                    {/* login button */}
                      <button className="w-[80%] mt-10 bg-orange-500 text-white font-bold text-2xl tracking-wider py-3  rounded shadow-2xl hover:bg-orange-600 transition duration-300 cursor-pointer"
                      onClick={submitHandler}
                      disabled={loading}>{loading?"processing...":"Sign in"}</button>

                      {error && (
                       <p className="text-red-600 font-medium mt-2 text-center">{error}</p>
                      )}
                    
          
                    <p className=" text-center mt-2 text-blue-900 ">
                       Already have an account? <span className="font-bold text-orange-500 cursor-pointer ">Login</span>
                    </p>
                      
             
          
                  </div>
          
        </>
        
  )
}

export default Signup
