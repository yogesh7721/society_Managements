import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'


import AdminDashboard from './admin/pages/AdminDashboard'
import Layout from './utils/Layout'
import Payment from './admin/pages/Payment'
import Profile from './admin/pages/Profile'
import Report from './admin/pages/Report'
import Users from './admin/pages/Users'
import SocietyAdminLogin from './pages/SocietyAdminLogin'
import SocietyAdminRegister from './pages/SocietyAdminRegister'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/ReactToastify.css';
import Homepage from './home_page/pages/Homepage'
import SocietyAdminLayout from './societyAdmin/societyAdminWork/components/SocietyAdminLayout'
import SocietyAdminDash from './societyAdmin/societyAdminWork/components/SocietyAdminDash'
import AdminRegister from './admin/pages/AdminRegister'
import AdminLogin from './admin/pages/AdminLogin'
import SecurityLogin from './societyAdmin/securityGaurd/SecurityLogin'
import SecurityRegister from './societyAdmin/securityGaurd/SecurityRegister'
import SecurityGaurdLogout from './societyAdmin/securityGaurd/SecurityGaurdLogout'
import SecurityGaurdHome from './societyAdmin/securityGaurd/SecurityGaurdHome'
import Complaint from './societyAdmin/societyAdminWork/pages/Complaint'
import Payments from './societyAdmin/societyAdminWork/pages/Payments'
import Notice from './societyAdmin/societyAdminWork/pages/Notice'
import Visitor from './societyAdmin/societyAdminWork/pages/Visitor'
import Reports from './societyAdmin/societyAdminWork/pages/Reports'
import TenantLogin from './societyAdmin/societyAdminWork/pages/TenantLogin'
import ViewTenantProfile from './societyAdmin/societyAdminWork/pages/ViewTenantProfile'
import AddNotice from './societyAdmin/societyAdminWork/pages/AddNotice'
import TenantRegister from './societyAdmin/societyAdminWork/pages/TenantRegister'

const App = () => {
  return <>
    <ToastContainer />
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homepage />} />

        <Route path='/dash' element={<Layout />}>
          <Route index element={<AdminDashboard />} />
          <Route path='login' element={<AdminLogin />} />
          <Route path='users' element={<Users />} />
          <Route path='complaints' element={<Complaint />} />
          <Route path='adminDashboard' element={<AdminDashboard />} />
          <Route path='payment' element={<Payment />} />
          <Route path='notice' element={<Notice />} />
          <Route path='profile' element={<Profile />} />
          <Route path='visitors' element={<Visitor />} />
          <Route path='report' element={<Report />} />
        </Route>
        <Route path="/societyAdmin" element={<SocietyAdminLayout />}>
          <Route index element={<SocietyAdminDash />} />
          <Route path="complaint" element={<Complaint />} />
          <Route path="payment" element={<Payments />} />
          <Route path="notice" element={<Notice />} />
          <Route path="visitor" element={<Visitor />} />
          <Route path="reports" element={<Reports />} />
          <Route path="tenantLogin" element={<TenantLogin />} />
          <Route path="viewProfile/:id" element={<ViewTenantProfile />} />
          <Route path="tenantRegister" element={<TenantRegister />} />
          <Route path="addNotice" element={<AddNotice />} />
          <Route path="securityHome" element={<SecurityGaurdHome />} />
          <Route path="securityRegister" element={<SecurityRegister />} />
          <Route path="securityLogin" element={<SecurityLogin />} />
          <Route path="securityLogout" element={<SecurityGaurdLogout />} />
        </Route>

        <Route path='/adminRegister' element={<AdminRegister />} />
        <Route path='/adminLogin' element={<AdminLogin />} />
        <Route path='/societyadminRegister' element={<SocietyAdminRegister />} />
        <Route path='/societyadminLogin' element={<SocietyAdminLogin />} />
        {/* <Route path='/' element={<ResidencyRegister />} /> */}
        {/* <Route path='/' element={<AdminLogin />} /> */}
        {/* <Route path='/' element={<AdminRegister />} /> */}
        <Route path='*' element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>

  </>
}

export default App
