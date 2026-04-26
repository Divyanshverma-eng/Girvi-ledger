import React from "react";
import {Routes,Route} from 'react-router-dom';
import Welcome from "./components/Welcome";
import RegisterPage from "./components/RegisterPage";
import Views from "./components/Views"
import RecordDetail from "./components/RecordDetail";
import Edit from "./components/Edit";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Welcome/>}/>
      <Route path="/record" element={<RegisterPage/>}/>
      <Route path ="/views" element={<Views/>}/>
      <Route path ="/views/detail/:id" element={<RecordDetail/>}/>
      <Route path ="/views/edit/:id" element={<Edit/>}/>
      
    </Routes>
  );
};

export default App;