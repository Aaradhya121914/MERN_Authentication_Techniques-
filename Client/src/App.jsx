import React from 'react'
import {Routes, Route } from 'react-router-dom'
import { AuthProvider } from './Context/AuthContext'
import Home from './Pages/Home'
import EmailVerify from './Pages/EmailVerify'
import Login from './Pages/Login'
import Logout from './Pages/Logout'
import Register from './Pages/Register'
import ResetPassword from './Pages/ResetPassword'
import NewLogin from './Pages/NewLogin'
import NewLogout from './Pages/NewLogout'



const App = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/email-verify' element={<EmailVerify />} />
        <Route path='/login' element={<Login />} />
        <Route path='/logout' element={<Logout />} />
        <Route path='/register' element={<Register />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        <Route path='/new-login' element={<NewLogin />} />
        <Route path='/new-logout' element={<NewLogout />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
