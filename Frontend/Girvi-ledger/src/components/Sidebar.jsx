import React from 'react'
import image from "./pngimage.png";
import { FaChartBar,  FaCog, FaFileAlt, FaHome } from "react-icons/fa";
import { Link } from 'react-router-dom';

import axios from "axios";
import { useNavigate } from "react-router-dom";



const Sidebar = () => {
  const navigate = useNavigate();

 const handleLogout = async () => {
  await axios.get("http://localhost:3000/users/logout", {
    withCredentials: true
  });

  navigate("/");
};
  return (
   <div className="w-1/6 min-h-screen bg-blue-950 text-white  ">
  <div className="px-1 relative">
    <img className="h-50 w-30" src={image} alt="" />

    <h4 className="absolute top-38 left-5 z-10 text-white text-xl font-bold tracking-wide">
      Girvi Ledger
    </h4>
    <div className='mt-10  flex flex-col'>
        {/* Dashboard */}
       <div className="flex flex-row  items-center gap-5 cursor-pointer py-2 border-b border-blue-300 hover:bg-linear-to-r from-blue-500 to-blue-300 hover:rounded "  >
       <FaHome className="transform scale-x-[-1] text-white ml-12" size={30} />
        <h2 className='font-bold text-xl mt-2'>Dashboard</h2>
       </div>

        {/* records */}
        <div className="flex flex-row  items-center gap-5 cursor-pointer py-2 border-b border-blue-300 hover:bg-linear-to-r from-blue-500 to-blue-300 hover:rounded"  >
       <FaFileAlt className="transform scale-x-[-1] text-white ml-12" size={30} />
        <Link to="/Views" className='font-bold text-xl mt-2 '>All Records</Link>
       </div>

       {/* reports */}
       <div className="flex flex-row  items-center gap-5 cursor-pointer py-2 border-b border-blue-300 hover:bg-linear-to-r from-blue-500 to-blue-300 hover:rounded"  >
       <FaChartBar className="transform scale-x-[-1] text-white ml-12" size={30} />
        <h2 className='font-bold text-xl mt-2'>Reports</h2>
       </div>
        {/* settings */}
       <div className="flex flex-row  items-center gap-5 cursor-pointer py-2 hover:bg-linear-to-r from-blue-500 to-blue-300 hover:rounded"  >
       <FaCog className="transform scale-x-[-1] text-white ml-12" size={30} />
        <h2 className='font-bold text-xl mt-2'>Settings</h2>
       </div>
    </div>

    
  </div>
   <button onClick={handleLogout} className=" absolute  bottom-10 ml-5  bg-blue-900 hover:bg-blue-700 text-white font-bold py-3 px-25 rounded-xl text-2xl shadow-2xl " type="submit">
       Logout
     </button>

 
</div>
  )
}

export default Sidebar
