import React from 'react'
import Signup from './Signup'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Userdash from './Userdash'
import ProtectedRoute from './ProtectedRoute'
import Forgotpass from './Forgotpass'
import Resetpass from './Resetpass'
import './App.css'

const App = () => {

  return (

    <>

      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/forgotpass' element={<Forgotpass />} />
          <Route path='/resetpass' element={<Resetpass />} />
          <Route path='/userdash' element={
            <ProtectedRoute>        
              
              <Userdash />
            </ProtectedRoute>

          } />
        </Routes>
      </BrowserRouter>

    </>
  )

}

export default App
