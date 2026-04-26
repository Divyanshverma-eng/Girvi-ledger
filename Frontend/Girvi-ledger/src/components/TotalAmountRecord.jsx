import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaBook, FaRupeeSign } from 'react-icons/fa'

const TotalAmountRecord = () => {
  const [records, setRecords] = useState([])
  const [stats, setStats] = useState({
    totalRecords: 0,
    totalAmount: 0,
    totalInterest: 0,
    grandTotal: 0
  })

  useEffect(() => {

    // ✅ Function ko andar le aao
    const fetchAndCalculate = async () => {
      try {
        const res = await axios.get("http://localhost:3000/records/views",
          { withCredentials: true }
        )
        const fetchedRecords = res.data.records
        setRecords(fetchedRecords)

        const today = new Date()
        let totalAmount = 0
        let totalInterest = 0

        for (let record of fetchedRecords) {
          if (record.status === "closed") continue

          totalAmount += record.totalAmount

          const mainDate = new Date(record.date)
          const mainDays = Math.floor((today - mainDate) / (1000 * 60 * 60 * 24))
          const mainInterest = (record.amount * record.interestRate * mainDays) / (100 * 30)
          totalInterest += mainInterest

          for (let txn of record.transactions) {
            const txnDate = new Date(txn.date)
            const txnDays = Math.floor((today - txnDate) / (1000 * 60 * 60 * 24))
            const txnInterest = (txn.amount * record.interestRate * txnDays) / (100 * 30)
            totalInterest += txnInterest
          }
        }

        setStats({
          totalRecords: fetchedRecords.length,
          totalAmount: Math.round(totalAmount),
          totalInterest: Math.round(totalInterest),
          grandTotal: Math.round(totalAmount + totalInterest)
        })

      } catch (err) {
        console.log(err)
      }
    }

    // Page load pe chalao
    fetchAndCalculate()

    // ✅ Event listener ke liye wrapper function
    const handleRefresh = () => {
      fetchAndCalculate()
    }

    window.addEventListener("refreshStats", handleRefresh)

    return () => {
      window.removeEventListener("refreshStats", handleRefresh)
    }

  }, []) 

  return (
    <div className='mt-5 flex justify-center items-center gap-5'>

      <div className="flex p-9 justify-center items-center shadow-2xl rounded bg-gray-200">
        <FaBook size={30} className="text-blue-900" />
        <h2 className='text-xl ml-2'>
          Total Records: <span className="text-xl font-bold">{stats.totalRecords}</span>
        </h2>
      </div>

      <div className="flex p-2 justify-center items-center shadow-2xl rounded bg-gray-200">
        <FaRupeeSign size={30} className="text-blue-900" />
        <h2 className='text-xl mt-7'>
          Total Amount: <br />
          <span className="text-sm tracking-tight text-gray-400">not included interest</span>
        </h2>
        <span className="text-xl font-bold ml-2">₹{stats.totalAmount}</span>
      </div>

      <div className="flex p-9 justify-center items-center shadow-2xl rounded bg-gray-200">
        <FaRupeeSign size={30} className="text-blue-900" />
        <h2 className='text-xl ml-2'>
          Total Interest: <span className="text-xl font-bold text-red-500">₹{stats.totalInterest}</span>
        </h2>
      </div>

      <div className="flex p-9 justify-center items-center shadow-2xl rounded bg-gray-200">
        <FaRupeeSign size={30} className="text-blue-900" />
        <h2 className='text-xl ml-2'>
          Grand Total: <span className="text-xl font-bold text-green-600">₹{stats.grandTotal}</span>
        </h2>
      </div>

    </div>
  )
}

export default TotalAmountRecord