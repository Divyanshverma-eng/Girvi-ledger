import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaArrowLeft } from 'react-icons/fa'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Edit = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    customerName: "", fatherName: "", address: "",
    itemName: "", weight: "", date: "", phone: "",
    amount: "", interestRate: "", note: ""
  })

  // ✅ Record fetch karo - date format bhi theek karo
  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/records/detail/${id}`,
          { withCredentials: true }
        )
        const data = res.data.record

        // ✅ Date format theek karo - "2026-03-10T00:00:00.000Z" → "2026-03-10"
        const formattedDate = data.date ? data.date.substring(0, 10) : ""

        setFormData({
          ...data,
          date: formattedDate
        })

      } catch (err) {
        console.log("Frontend error:", err.response?.data)
        console.log("Status:", err.response?.status)
      }
    }
    fetchdata()
  }, [id])

  // ✅ Edit submit karo
  const handleEdit = async () => {
    try {
      await axios.put(`http://localhost:3000/records/edit/${id}`, formData,
        { withCredentials: true }
      )
       window.dispatchEvent(new Event("refreshStats"))
       
      navigate(-1)
    } catch (err) {
      console.log(err)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className='p-10 flex flex-col'>

      {/* Header */}
      <div className="sticky top-5 z-50 p-5 shadow-2xl bg-gray-200 rounded-2xl flex items-center">
        <Link
          to="/views"
          className="flex items-center gap-2 bg-blue-950 hover:bg-blue-500 text-white px-4 py-2 rounded"
        >
          <FaArrowLeft /> Back
        </Link>
        <h1 className='font-bold text-4xl sm:ml-150'>
          Edit Detail of <span className='text-red-500'>{formData.customerName} ji</span>
        </h1>
      </div>

      {/* Form Fields */}
      <div className='grid grid-cols-2 p-5 shadow-2xl mt-10 rounded-xl gap-10'>
        {[
          { label: "Customer Name", name: "customerName", type: "text", placeholder: "Customer Name" },
          { label: "Father Name",   name: "fatherName",   type: "text", placeholder: "Father Name" },
          { label: "Address",       name: "address",      type: "text", placeholder: "Address" },
          { label: "Item Name",     name: "itemName",     type: "text", placeholder: "Jhumki, Tika, Ring" },
          { label: "Item Weight",   name: "weight",       type: "text", placeholder: "Item Weight" },
          { label: "Date",          name: "date",         type: "date", placeholder: "" },
          { label: "Phone Number",  name: "phone",        type: "text", placeholder: "0000000000" },
          { label: "Amount",        name: "amount",       type: "text", placeholder: "₹ 0000" },
          { label: "Interest Rate", name: "interestRate", type: "text", placeholder: "Interest Rate" },
          { label: "Note",          name: "note",         type: "text", placeholder: "Note" },
        ].map((field) => (
          <div key={field.name} className='flex flex-col bg-blue-200 gap-2 p-5 rounded-xl shadow-2xl'>
            <h3 className='text-blue-900 font-bold text-xl'>{field.label}</h3>
            <input
              type={field.type}
              name={field.name}
              value={formData[field.name] || ""}
              onChange={handleChange}
              placeholder={field.placeholder}
              className="w-full font-medium text-xl border px-3 py-1 border-blue-200 bg-blue-50 rounded"
            />
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <button
        onClick={handleEdit}
        className='flex justify-center items-center bg-blue-950 font-extrabold px-3 py-3 text-white mt-5 rounded text-2xl tracking-widest hover:bg-blue-500 cursor-pointer'
      >
        Save Changes
      </button>

    </div>
  )
}

export default Edit