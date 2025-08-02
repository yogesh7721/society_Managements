const { SecurityGaurdLogin, SecurityGaurdRegister, SecurityGaurdLogout, getSecurity } = require("../controllers/securityGaurd")


const router = require("express").Router()

router
    .post("/securityRegister", SecurityGaurdRegister)
    .post("/securityLogin", SecurityGaurdLogin)
    .post("/securitylogout", SecurityGaurdLogout)
    .get("/fetchsecurity", getSecurity)

module.exports = router