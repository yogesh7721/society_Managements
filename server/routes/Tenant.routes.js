const { TenantLogin, TenantLogout } = require("../controllers/auth.Controller")
const { CreateComplain, getAllNotice, getSelfComplaint, getTenantProfile, getPendingPayments, updateStatus } = require("../controllers/tenant.controller")
const { TenantProtected } = require("../middleware/Protected")


const router = require("express").Router()

router
    .get("/fetchSelfComplaint", TenantProtected, getSelfComplaint)
    .get("/fetchallNotice", getAllNotice)
    .get("/tenantProfile", TenantProtected, getTenantProfile)
    .get("/getallNotice", getAllNotice)
    .post("/createComplain", TenantProtected, CreateComplain)
    .post("/tenantLogin", TenantLogin)
    .post("/tenantLogout", TenantLogout)
    .put("/updateStatus/:id", updateStatus)




module.exports = router