import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";
import { Link } from "react-router-dom";

const RecordsTable = ({ filterRecords }) => {

  // ─────────────────────────────────────────
  // States
  // ─────────────────────────────────────────
  const [records, setRecords]               = useState([])
  const [loading, setLoading]               = useState(true)
  const [interestMap, setInterestMap]       = useState({})

  const [transaction, setTransaction]       = useState(null)
  const [transactionData, setTransactionData] = useState({ amount: "", date: "", note: "" })

  const [payment, setPayment]               = useState(null)
  const [paymentData, setPaymentData]       = useState({ amount: "", date: "" })


  // ─────────────────────────────────────────
  // Fetch Records + Interest on Load
  // ─────────────────────────────────────────
  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const res = await axios.get("http://localhost:3000/records/views", {
          withCredentials: true,
        })
        const fetchedRecords = res.data.records
        setRecords(fetchedRecords)

        // Har record ki interest alag fetch karo
        const interestPromises = fetchedRecords.map((r) =>
          axios
            .get(`http://localhost:3000/records/interest/${r._id}`, { withCredentials: true })
            .then((res) => ({ id: r._id, data: res.data }))
            .catch(() => ({ id: r._id, data: null }))
        )

        const interestResults = await Promise.all(interestPromises)

        const map = {}
        interestResults.forEach(({ id, data }) => {
          map[id] = data
        })
        setInterestMap(map)

      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }

    fetchRecords()
  }, [])


  // ─────────────────────────────────────────
  // Add Transaction
  // ─────────────────────────────────────────
  const addTransaction = async (recordId) => {
    try {
      const res = await axios.post(
        `http://localhost:3000/records/transaction/${recordId}`,
        transactionData,
        { withCredentials: true }
      )

      alert(res.data.message)
      setTransaction(null)
      setTransactionData({ amount: "", date: "", note: "" })

      // Stats refresh karo
      window.dispatchEvent(new Event("refreshStats"))

      // Is record ki interest update karo
      const interestRes = await axios.get(
        `http://localhost:3000/records/interest/${recordId}`,
        { withCredentials: true }
      )
      setInterestMap((prev) => ({ ...prev, [recordId]: interestRes.data }))

    } catch (err) {
      console.log(err)
    }
  }

  const handleTransactionChange = (e) => {
    setTransactionData({ ...transactionData, [e.target.name]: e.target.value })
  }


  // ─────────────────────────────────────────
  // Add Payment
  // ─────────────────────────────────────────
  const addPayment = async (recordId) => {
    try {
      const res = await axios.post(
        `http://localhost:3000/records/payment/${recordId}`,
        paymentData,
        { withCredentials: true }
      )

      alert(res.data.message)
      setPayment(null)
      setPaymentData({ amount: "", date: "" })

      // Stats refresh karo
      window.dispatchEvent(new Event("refreshStats"))

      // Is record ki interest update karo
      const interestRes = await axios.get(
        `http://localhost:3000/records/interest/${recordId}`,
        { withCredentials: true }
      )
      setInterestMap((prev) => ({ ...prev, [recordId]: interestRes.data }))

      // Records reload karo (amount + date DB mein change hua)
      const recordsRes = await axios.get("http://localhost:3000/records/views", {
        withCredentials: true,
      })
      setRecords(recordsRes.data.records)

    } catch (err) {
      console.log(err)
    }
  }


  // ─────────────────────────────────────────
  // Display Records (filtered ya saare)
  // ─────────────────────────────────────────
  const displayRecords =
    filterRecords !== null && filterRecords !== undefined
      ? filterRecords
      : records

  if (loading) return <div>Loading....</div>


  // ─────────────────────────────────────────
  // UI
  // ─────────────────────────────────────────
  return (
    <div className="p-5 shadow-2xl">
      <div className="overflow-y-auto h-[73vh] sm:w-[94vw]">
        <table className="w-full border-collapse shadow-2xl rounded-lg">

          {/* ── Table Header ── */}
          <thead className="bg-gray-300 text-gray-700 sticky top-0 z-10">
            <tr className="text-xl font-extrabold">
              <th className="p-3 text-left">S.No</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Address</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Total Interest</th>
              <th className="p-3 text-left">
                Total Amount <br />
                <span className="text-sm text-gray-400">Included interest</span>
              </th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          {/* ── Table Body ── */}
          <tbody className="bg-gray-100">
            {displayRecords.map((record, index) => (
              <tr key={record._id} className="border-t text-xl font-bold">

                {/* Basic Info */}
                <td className="p-3">{index + 1}</td>
                <td className="p-3 font-semibold text-xl text-blue-700">{record.customerName}</td>
                <td className="p-3">{record.address}</td>
                <td className="p-3 font-bold">₹{record.amount}</td>
                <td className="p-3">{new Date(record.date).toLocaleDateString("en-IN")}</td>

                {/* Interest Columns */}
                <td className="p-3 text-red-500">
                  ₹{interestMap[record._id]?.totalInterest ?? 0}
                </td>
                <td className="p-3 text-red-500 font-extrabold">
                  ₹{interestMap[record._id]?.totalAmount ?? 0}
                </td>

                {/* ── Actions ── */}
                <td className="p-3 flex gap-2 items-center">

                  {/* Edit */}
                  <Link
                    to={`/views/edit/${record._id}`}
                    className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1 rounded shadow cursor-pointer"
                  >
                    <FaEdit /> Edit
                  </Link>

                  {/* View */}
                  <Link
                    to={`/views/detail/${record._id}`}
                    className="flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded shadow cursor-pointer"
                  >
                    View
                  </Link>

                  {/* Delete */}
                  <button className="bg-red-500 text-white p-2 rounded shadow cursor-pointer">
                    <FaTrash />
                  </button>

                  {/* ── Add Payment Popup ── */}
                  <div className="relative">
                    <button
                      className="bg-purple-500 text-white p-2 rounded shadow cursor-pointer"
                      onClick={() => setPayment(record._id)}
                    >
                      Add Payment
                    </button>

                    {payment === record._id && (
                      <div
                        className="absolute z-50 bg-white border border-purple-400 shadow-xl rounded p-3 flex flex-col gap-2"
                        style={{ width: "200px", top: "0px", right: "110%" }}
                      >
                        {/* Close */}
                        <button
                          className="self-end text-red-500 font-extrabold text-sm"
                          onClick={() => setPayment(null)}
                        >✕</button>

                        {/* Amount */}
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-sm">Payment Amount</label>
                          <input
                            className="p-2 border border-purple-500 rounded text-sm"
                            type="text"
                            value={paymentData.amount}
                            onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                            placeholder="Enter amount"
                          />
                        </div>

                        {/* Date */}
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-sm">Payment Date</label>
                          <input
                            className="p-2 border border-purple-500 rounded text-sm"
                            type="date"
                            value={paymentData.date}
                            onChange={(e) => setPaymentData({ ...paymentData, date: e.target.value })}
                          />
                        </div>

                        {/* Submit */}
                        <button
                          className="bg-purple-600 text-white p-2 rounded text-sm cursor-pointer"
                          onClick={() => addPayment(record._id)}
                        >
                          Submit Payment
                        </button>
                      </div>
                    )}
                  </div>

                  {/* ── Add Transaction Popup ── */}
                  <div className="relative">
                    <button
                      className="bg-orange-500 text-white p-2 rounded shadow cursor-pointer"
                      onClick={() => setTransaction(record._id)}
                    >
                      Add Transaction
                    </button>

                    {transaction === record._id && (
                      <div
                        className="absolute z-50 bg-white border border-blue-400 shadow-xl rounded p-3 flex flex-col gap-2"
                        style={{ width: "200px", top: "0px", right: "110%" }}
                      >
                        {/* Close */}
                        <button
                          className="self-end text-red-500 font-extrabold text-sm"
                          onClick={() => setTransaction(null)}
                        >✕</button>

                        {/* Amount */}
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-sm">Increased Amount</label>
                          <input
                            className="p-2 border border-blue-500 rounded text-sm"
                            name="amount"
                            value={transactionData.amount}
                            onChange={handleTransactionChange}
                            type="text"
                            placeholder="Enter amount"
                          />
                        </div>

                        {/* Date */}
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-sm">Date</label>
                          <input
                            className="p-2 border border-blue-500 rounded text-sm"
                            type="date"
                            name="date"
                            value={transactionData.date}
                            onChange={handleTransactionChange}
                          />
                        </div>

                        {/* Note */}
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-sm">Note</label>
                          <input
                            className="p-2 border border-blue-500 rounded text-sm"
                            type="text"
                            name="note"
                            value={transactionData.note}
                            onChange={handleTransactionChange}
                            placeholder="Enter note"
                          />
                        </div>

                        {/* Submit */}
                        <button
                          className="bg-blue-600 text-white p-2 rounded text-sm"
                          onClick={() => addTransaction(record._id)}
                        >
                          Submit
                        </button>
                      </div>
                    )}
                  </div>

                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  )
}

export default RecordsTable