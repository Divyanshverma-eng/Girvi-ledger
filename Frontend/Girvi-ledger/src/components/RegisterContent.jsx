import React, { useState } from 'react'
import { FaBalanceScale, FaBox, FaCalendarAlt,  FaMapMarkerAlt, FaNotesMedical, FaPercentage, FaPhone, FaRupeeSign, FaStickyNote, FaUser, FaUserTie } from 'react-icons/fa'
import axios from 'axios';
import {useNavigate} from 'react-router-dom';


const RegisterContent = () => {
const [formData, setFormData] = useState({customerName: '', fatherName: '', itemName: '', weight: '', phone: '', amount: '', interestRate: '', date: '', address: '', note: ''});
const[loading,setLoading]=useState(false);
const[error,setError]=useState("");
const navigate = useNavigate();

const handleChange=(e)=>{
  setFormData({...formData,[e.target.name]:e.target.value})
}

const submitHandler=async(e)=>{
  e.preventDefault();
  setError("");
  setLoading(true);
  try{
    const res = await axios.post(
      "http://localhost:3000/records/create",
      formData,
      {withCredentials: true}
    )

    navigate("/views",{
      state: {customerName:formData.customerName,
      fatherName:formData.fatherName,
      itemName:formData.itemName,
      weight:formData.weight,
      phone:formData.phone,
      amount:formData.amount,
      interestRate:formData.interestRate,
      date:formData.date,
      address:formData.address,
      note:formData.note}
    })
     setTimeout(() => {
    alert(res.data.message)
    }, 100)
  }catch(err){
      setError(err.response?.data?.message||"Something went wrong")
    }finally{
      setLoading(false)
    }
}

  
  return (
    <div className='w-5/6 bg-blue-100 h-screen flex flex-col py-10 '>
      {/* Top part */}
      <div className='flex flex-col shadow-[0_6px_0px_-4px_rgba(0,0,7,0.1)]'>
        <h1 className="text-6xl font-bold text-blue-950 tracking-tight px-10">New Girvi Record</h1>
        <h3 className="text-xl text-blue-900 mt-2 mb-5 font-bold tracking-wider px-10">Add new pledged item details</h3>
      </div>

      {/* form part */}
      <div className="px-20 py-10 mt-10 ">
        <form onSubmit={submitHandler} >
          {/* 2 column 4 row grid */}
          <div className='grid grid-cols-2 gap-5'>

            {/* Input 1 */}
            <div className='p-5 bg-white shadow-2xl flex flex-row gap-5 rounded-xl'>
              <FaUser className="text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl'>Customer name</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50  w-[31vw]' type="text" placeholder="Enter Full Name" name="customerName" value={formData.customerName} onChange={handleChange} />
              </div>
            </div>

            <div className='p-5 bg-white shadow-2xl flex flex-row gap-5 rounded-xl'>
              <FaUserTie className="text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl'>Father's Name</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50  w-[31vw]' type="text" placeholder="Enter Father's Name" name="fatherName" value={formData.fatherName} onChange={handleChange} />
              </div>
            </div>

            <div className='p-5 bg-white shadow-2xl  flex flex-row gap-5 rounded-xl'>
              <FaBox className="text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl'>Item Name</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50  w-[31vw]' type="text" placeholder="Enter Item Name" name="itemName" value={formData.itemName} onChange={handleChange} />
              </div>
            </div>

            <div className='p-5 bg-white shadow-2xl flex flex-row gap-5 rounded-xl'>
              <FaBalanceScale className="text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl'>Item Weight</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50 w-[31vw]' type="text" placeholder="Enter Item Weight" name="weight" value={formData.weight} onChange={handleChange} />
              </div>
            </div>

            {/* Input 2 */}
            <div className='p-5 bg-white shadow-2xl flex flex-row gap-5 rounded-xl'>
              <FaPhone className=" transform scale-x-[-1] text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl '>Phone Number</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50 w-[31vw]' type="text" placeholder="Enter Phone Number" name="phone" value={formData.phone} onChange={handleChange} />
              </div>
            </div>

           

            {/* Input 4 */}
            <div className='p-5 bg-white shadow-2xl flex flex-row gap-5 rounded-xl'>
              <FaRupeeSign className="text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl'>Amount</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50  w-[31vw]' type="text" placeholder="Enter Amount" name="amount" value={formData.amount} onChange={handleChange} />
              </div>
            </div>

            {/* Input 5 */}
            <div className='p-5 bg-white shadow-2xl flex flex-row gap-5 rounded-xl'>
              <FaPercentage className="text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl'>Interest Rate</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50  w-[31vw]' type="text" placeholder="Enter Interest Rate" name="interestRate" value={formData.interestRate} onChange={handleChange} />
              </div>
            </div>

            {/* Input 6 */}
            <div className='p-5 bg-white shadow-2xl flex flex-row gap-5 rounded-xl'>
              <FaCalendarAlt className="text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl'>Date</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50  w-[31vw]' type="date" name="date" value={formData.date} onChange={handleChange} />
              </div>
            </div>

            {/* Input 7 */}
            <div className='p-5 bg-white shadow-2xl flex flex-row gap-5 rounded-xl'>
              <FaMapMarkerAlt className="text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl'>Address</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50  w-[31vw]' type="text" placeholder="Enter Address" name="address" value={formData.address} onChange={handleChange} />
              </div>
            </div>

            {/* Input 8 */}
            <div className='p-5 bg-white shadow-2xl flex flex-row gap-5 rounded-xl'>
              <FaStickyNote className="text-blue-900" size={50} />
              <div className='flex flex-col'>
                <h3 className='text-blue-900 font-bold text-xl'>Notes</h3>
                <input className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50 w-[31vw]' type="text" placeholder="Enter Notes" name="note" value={formData.note} onChange={handleChange} />
              </div>
            </div>

          </div>
          {error && (
                       <p className="text-red-600 font-medium mt-2 text-center">{error}</p>
                      )}

          <button className='ml-[26vw] mt-10 bg-orange-500 hover:bg-orange-700 text-white font-bold py-5 px-40 rounded-xl shadow-2xl text-2xl ' type="submit" disabled={loading}>{loading?"Processing...":"Add Record"} 
          </button>
        </form>

      </div>
    </div>
  )
}

export default RegisterContent