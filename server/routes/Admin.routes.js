const { getAllTenant, getAllNotice } = require("../controllers/admin.controller")


const router = require("express").Router()

router
    .get("/getallTenant", getAllTenant)
    .get("/getAllNotice", getAllNotice)

module.exports = router