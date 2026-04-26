import React, { useEffect, useState } from 'react'
import axios from "axios"
import { Link, useParams } from 'react-router-dom'

const RecordDetail = () => {
  const [record, setRecord] = useState(null)
  const[interestData ,setInterestData]= useState(null)
 
  const { id } = useParams()

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/records/detail/${id}`,
          { withCredentials: true }
        )
        console.log(res.data.record)
        setRecord(res.data.record);

        const interestRes = await axios.get(`http://localhost:3000/records/interest/${id}`,
          {withCredentials:true}
        )
        // console.log(interestRes.data)
        setInterestData(interestRes.data)
      } catch (err) {
        console.log(err)
      }
    }
    fetchRecords();
  }, [id])

  if (!record) return <div>Loading...</div>

  const rows = [
    { label: "Customer Name", value: record.customerName },
    { label: "Father Name",   value: `Mr. ${record.fatherName}` },
    { label: "Phone Number",  value: record.phone },
    { label: "Address",       value: record.address },
    { label: "Item",          value: record.itemName },
    { label: "Weight",        value: record.weight },
    { label: "Amount",        value: `₹${record.amount}` },
    { label: "Interest Rate", value: `${record.interestRate}% per month` },
    { label: "Date",          value: record.date },
    { label: "Note",          value: record.note },
    
   
  ]

  return (
  <div className="h-screen flex flex-col p-10 gap-4">
    
    {/* Header - upar fixed */}
    <div className="p-5 shadow-2xl bg-gray-200 rounded-2xl flex justify-center items-center">
      <h1 className='font-bold text-4xl'>
        Detail of <span className='text-red-500'>{record.customerName} ji</span>
      </h1>
    </div>

    {/* Scrollable Area - flex-1 matlab bacha hua poora beech ka space */}
    <div className='h-[80vw] overflow-y-auto px-10 py-5 shadow-2xl rounded-2xl mt-10 bg-blue-100 '>

      {rows.map((row, index) => (
        <div key={index}>
          <div className='grid grid-cols-2 mt-5'>
            <h3 className='text-2xl tracking-wide font-medium text-gray-500'>{row.label}:</h3>
            <h3 className='text-2xl tracking-wide font-bold italic text-black'>{row.value}</h3>
          </div>
          <hr className='text-gray-300 mt-3' />
        </div>
      ))}

      {/* Transactions */}
      <div className='mt-5'>
        <h3 className='text-2xl tracking-wide font-medium text-gray-500'>Transactions:</h3>
        {record.transactions && record.transactions.length > 0 ? (
          record.transactions.map((txn, index) => (
            <div key={index} className='grid grid-cols-2 mt-3 bg-blue-50 p-3 rounded-lg'>
              <h3 className='text-xl font-medium text-gray-500'>Transaction {index + 1}</h3>
              <div className='text-xl font-bold italic text-black'>
                <p>₹{txn.amount}</p>
                <p className='text-gray-500 text-sm'>{txn.date}</p>
                <p className='text-gray-500 text-sm'>{txn.note}</p>
                <p className='text-red-500 text-sm'>{txn.transactionInterest}</p>
              </div>
            </div>
          ))
        ) : (
          <p className='text-xl text-blue-500 mt-2'>no any transaction</p>
        )}
      </div>
      <hr className='text-gray-300 mt-3' />

      <div className='mt-5'>
        <h3 className='text-2xl tracking-wide font-medium text-gray-500'>Payments:</h3>
        {record.payments && record.payments.length > 0 ? (
         record.payments.map((pay, index) => (
      <div key={index} className='grid grid-cols-2 mt-3 bg-blue-50 p-3 rounded-lg'>
        <h3 className='text-xl font-medium text-gray-500'>Payment {index + 1}</h3>
        <div className='text-xl font-bold italic text-black'>
          <p>₹{pay.amount}</p>
          <p className='text-gray-500 text-sm'>{pay.date}</p>
          <p className='text-red-500 text-sm'>{pay.note}</p>  {/* ← sahi field */}
        </div>
      </div>
    ))
  ) : (
    <p className='text-xl text-blue-500 mt-2'>No any payment</p>
  )}
</div>

      {/* Total Interest */}
      <div className='grid grid-cols-2 mt-5'>
        <h3 className='text-2xl tracking-wide font-bold text-red-500'>Total Interest:</h3>
        <h3 className='text-2xl tracking-wide font-bold text-red-500 italic'>₹{interestData?.totalInterest ?? 0}</h3>
      </div>

      <hr className="text-gray-300 mt-5" />

      {/* Total Amount */}
      <div className='grid grid-cols-2 mt-5 mb-5'>
        <h3 className='text-2xl tracking-wide font-bold text-red-500'>Total Amount:<br/><span className="text-sm text-gray-500 -mt-10">amount included interest</span></h3>
        <h3 className='text-2xl tracking-wide font-bold text-red-500 italic'>₹{interestData?.totalAmount ?? 0}</h3>
      </div>

      

    </div>

    {/* Back Button - hamesha neeche */}
    <Link
      to="/views"
      className="bg-blue-500 hover:bg-blue-600 text-white text-xl font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 cursor-pointer mt-10"
    >
      Back to Records
    </Link>

  </div>
)
}

export default RecordDetail