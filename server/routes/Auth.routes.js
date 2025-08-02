const { AdminRegister, AdminLogin, AdminLogout, SocietyAdminRegister, SocietyAdminLogin, SocietyAdminLogout, TenantRegister, TenantLogin, TenantLogout, TenantUpdate, } = require("../controllers/auth.Controller")
const { TenantProtected } = require("../middleware/Protected")


const router = require("express").Router()

router
    .post("/adminRegister", AdminRegister)
    .post("/adminLogin", AdminLogin)
    .post("/adminLogout", AdminLogout)

    // Society Admin
    .post("/societyAdminRegister", SocietyAdminRegister)
    .post("/societyAdminLogin", SocietyAdminLogin)
    .post("/societyAdminLogout", SocietyAdminLogout)

    // Tenant 
    .post("/tenantRegister", TenantRegister)
    .put("/tenantUpdate/:id", TenantUpdate)
    .post("/tenantLogin", TenantLogin)
    .post("/tenantLogout", TenantLogout)

module.exports = router