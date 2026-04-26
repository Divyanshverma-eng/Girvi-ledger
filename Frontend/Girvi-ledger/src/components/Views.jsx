import React, { useState } from 'react'
import Navbar from './Navbar'
import TotalAmountRecord from './TotalAmountRecord'
import RecordsTable from './RecordsTable'

const Views = () => {
  const[filterRecords,setFilterRecords]= useState(null)

  const handleSearch=(results)=>{
       setFilterRecords(results);
  }
  return (
    <div className='py-5 px-10 '>
      <Navbar onSearch={handleSearch} />
      <TotalAmountRecord/>
      <RecordsTable filterRecords={filterRecords}/>
    </div>
  )
}

export default Views
