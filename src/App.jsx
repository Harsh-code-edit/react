
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { Button } from './components/ui/button'
import Login from './auth/Login'
import Register from './auth/Register'
import { Toaster } from 'sonner'
import Dashboard from './pages/Dashboard'
import Sidebar from './pages/Sidebar'
import Employees from './pages/Employees'
import { LogOut } from 'lucide-react'
import Logout from './pages/Logout'

function App() {
 

  return (
    <>
     <div>

         <BrowserRouter>
         <Routes>

          
          <Route path='/' element={<Navigate to="/login" />}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/sidebar' element={<Sidebar/>}/>
          <Route path='/employees' element={<Employees/>}/>
          <Route path='/logout' element={<Logout/>}/>
          {/* <Route path='/logout' element={</>}/> */}

          
         </Routes>
         </BrowserRouter>
      
      <Toaster/>



     </div>
    </>
  )
}

export default App
