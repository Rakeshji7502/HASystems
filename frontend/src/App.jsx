import React from 'react'
import Homepage from './Pages/Homepage'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Appoint from './Component/Appoint';
import Appointment from './Pages/Appointment';
import RegisterDoctor from './Pages/RegisterDoctor';



const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Homepage />}/>
      <Route path='/appointment' element={<Appointment/>}/>
      <Route path='/registration' element={<RegisterDoctor/>}/>
    </Routes>
    </BrowserRouter>
    
    
    </>
  )
}

export default App
