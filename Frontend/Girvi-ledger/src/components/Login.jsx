import React ,{useState}from 'react'
import axios from 'axios';
import image from "./pngimage.png";
import { FaLock, FaPhone } from "react-icons/fa";  
import { useNavigate } from 'react-router-dom';


const Login = () => {

  const [formData,setFormData] = useState({identifier:"", password:""})
  const[error,setError]=useState("")
  const[loading,setLoading]=useState(false)
  const navigate= useNavigate();

  //input yaha se change hoga
  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }

  //submit handler
  const handleSubmit = async()=>{
    setError("")
    setLoading(true)
    try{
      const res =await axios.post(
        "http://localhost:3000/users/login",
        formData,
        {withCredentials:true}
      )
    
       navigate("/record",{
        state:{
          identifier:formData.identifier,
          }
        
      })
      setTimeout(() => {
        alert(res.data.message)
      }, 100);

    }catch(err){
      setError(err.response?.data?.message||"Something went wrong")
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
                <h1 className=" font-bold mt-4 text-4xl text-blue-900">Login</h1>
                <p className=" text-center mt-2 text-blue-900">
                  Welcome back! Please login to your account
                </p>
                
                 {/* phone number or email input field */}
                <div className="flex flex-col gap-2  mt-10 w-full  p-3 bg-blue-100 rounded shadow-2xl ">
                 <div className="flex flex-row gap-2">
                   <FaPhone className="transform scale-x-[-1] text-blue-900" size={30} />
                   <h3 className=" text-blue-900 font-bold text-xl">Phone Number or Email</h3></div>
                  <input  className="font-medium text-xl ml-10 border px-3 py-1 border-blue-200  bg-blue-50 rounded"type="text" name="identifier"
                  value={formData.identifier}
                  onChange={handleChange} placeholder="Enter your phone number or email" />
                </div>
      
                 {/* phone number or email input field */}
                <div className="flex flex-col gap-2  mt-10 w-full  p-3 bg-blue-100 rounded shadow-2xl ">
                 <div className="flex flex-row gap-2">
                   <FaLock className="transform scale-x-[-1] text-blue-900" size={30} />
                   <h3 className=" text-blue-900 font-bold text-xl">Password</h3></div>
                  <input  className="font-medium text-xl ml-10 border px-3 py-1 border-blue-200  bg-blue-50 rounded"type="password" name="password" 
                  value={formData.password}
                  onChange={handleChange}placeholder="Enter your password" />
                </div>
      
                {/* forgot password link */}
                 <div className="mt-1"><h3 className="font-bold text-orange-500 absolute right-7 ">Forgot Password?</h3>
                 </div>
                
                {/* login button */}
                  <button className="w-[80%] mt-10 bg-orange-500 text-white font-bold text-2xl tracking-wider py-3  rounded shadow-2xl hover:bg-orange-600 transition duration-300 cursor-pointer"
                  onClick={handleSubmit}
                  disabled={loading}
                 >{loading?"Logging in...":"Login"}</button>

                 {error && (
                       <p className="text-red-600 font-medium mt-2 text-center">{error}</p>
                 )}
                    
               
      
                <p className=" text-center mt-2 text-blue-900 ">
                   Don't have an account? <span className="font-bold text-orange-500 cursor-pointer">Sign Up</span>
                </p>
                  
         
      
              </div>
      
    </>
  )
}

export default Login
