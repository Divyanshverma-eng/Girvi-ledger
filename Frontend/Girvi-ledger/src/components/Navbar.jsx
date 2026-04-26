import React from 'react'
import { FaCog, FaHome, FaSignOutAlt, FaSearch } from 'react-icons/fa'
import { Link,} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
import { useState } from 'react'




const Navbar = ({onSearch}) => {
   const [searchText, setSearchText] = useState("");
   const [searchIcon, setSearchIcon] = useState(false);
   const navigate = useNavigate();

  const handleLogout = async () => {
  await axios.get("http://localhost:3000/users/logout", {
    withCredentials: true
  });

  navigate("/");
}

 const searchHandle= async(e)=>{
    const value = e.target.value
    setSearchText(value)

    if(value.trim()===""){
      onSearch(null)
      return
    }
    try{
      const res =await axios.get(
        `http://localhost:3000/records/search?q=${value}`,
        { withCredentials:true}
      )
      onSearch(res.data)
    }catch(err){
      console.log(err)
    }
  }
  return (
    <div className=" sticky top-5 z-50 p-5 shadow-2xl  bg-gray-200 rounded-2xl flex justify-between items-center" >
      <h1 className='font-bold text-4xl '>Girvi Records</h1>
      
      <div>
        <li className='flex flex-row gap-10'>
          <div>
            {searchIcon ? (
        <input
          type="text"
          placeholder="Search..."
          className='font-medium text-xl mt-1 border px-3 py-1 border-blue-200 bg-blue-50  w-[31vw]'
          autoFocus
          value={searchText}
          onChange={searchHandle}
          onBlur={() => {
            if(searchText.trim()===""){
              setSearchIcon(false)
            }
          }} // input se bahar click (onBlur) → wapas icon
        />
      ) : (
        <FaSearch
          size={45} className="p-3 rounded-full text-white  cursor-pointer bg-blue-900"
          onClick={() => setSearchIcon(true)}
        />
      )}

          </div>


          <Link to="/record" className="flex flex-row gap-2 items-center">
            <FaHome size={20} className=" text-blue-900 cursor-pointer" />
            <span className="font-bold text-xl underline cursor-pointer">Home</span>
           </Link>

           <div  onClick={handleLogout} className="flex flex-row gap-2 items-center">
            <FaSignOutAlt size={20} className="rotate-[270deg] text-blue-900 cursor-pointer" />
            <span className="font-bold text-xl underline cursor-pointer">Logout</span>
           </div>

           <Link to="/record" className="flex flex-row gap-2 items-center">
            <FaCog size={20} className=" text-blue-900 cursor-pointer" />
            <span className="font-bold text-xl underline cursor-pointer">Setting</span>
           </Link>
        </li>
      </div>
      
      
    </div>
  )
}

export default Navbar
