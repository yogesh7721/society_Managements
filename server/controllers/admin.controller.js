
const Notice = require("../model/Notice")
const SocietyAdmin = require("../model/SocietyAdmin")
const asynchandler = require("express-async-handler")

exports.getAllTenant = asynchandler(async (req, res) => {
    const result = await SocietyAdmin.find()
    res.json({ message: "Tenant Fetch Success...", result })
})
exports.getAllNotice = asynchandler(async (req, res) => {
    const result = await Notice.find()
    res.json({ message: "Notice Fetch Success...", result })
})