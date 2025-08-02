const { CreateNotice, getAllTenant, getAllNotice, getAllComplaint, getPendingPayments, getAllPayments, ViewTenantProfile, getViewSelfComplaint } = require("../controllers/societyAdmin")
const { getSelfComplaint } = require("../controllers/tenant.controller")
const { SocietyAdminProtected, TenantProtected } = require("../middleware/Protected")



const router = require("express").Router()

router
    .get("/pendingPayment", getPendingPayments)
    .get("/fetchallPayment", getAllPayments)
    .get("/getAllTenant", getAllTenant)
    .get("/viewTenantProfile/:id", SocietyAdminProtected, ViewTenantProfile)
    .get("/getAllComplaint", getAllComplaint)

    // .get("/getSelfComplain/:id", getViewSelfComplaint)
    .get("/fetchSelfComplaint/:id", TenantProtected, getSelfComplaint)
    .get("/getAllNotice", getAllNotice)
    .post("/createNotice", CreateNotice)

module.exports = router