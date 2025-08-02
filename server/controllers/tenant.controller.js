

const Auth = require("../model/Auth");
const Complaint = require("../model/Complaint");
const Notice = require("../model/Notice");
const SocietyAdmin = require("../model/SocietyAdmin");
// const Tenant = require("../model/Tenant");
const { checkEmpty } = require("../utils/checkEmpty");
const asyncHandler = require("express-async-handler");

exports.CreateComplain = asyncHandler(async (req, res) => {
    const { title, description } = req.body;
    const { isError, error } = checkEmpty({ title, description });
    if (isError) {
        return res.status(400).json({ message: "All fields are required", error });
    }
    console.log("userrrrr", req.tenant);

    const result = await Complaint.create({ tenantId: req.tenant, title, description });

    res.status(201).json({ message: "Complaint created successfully!", result });
});





// exports.getSelfComplaint = asyncHandler(async (req, res) => {
//     const result = await Tenant.find({ tenantId: req.user });
//     res.status(200).json({ message: "Fetch self complaints successful.", result });
// });
exports.getSelfComplaint = asyncHandler(async (req, res) => {
    const result = await Complaint.find({ tenantId: req.tenant }).populate("tenantId")
    console.log("result", result);

    res.status(200).json({
        message: "Fetch self complaints successful.",
        result
    });
});

exports.getAllNotice = asyncHandler(async (req, res) => {
    const result = await Notice.find()
    res.json({ message: "Notice Fetch Success...", result })
})


///// mobile.......
exports.TenantLogin = asyncHandler(async (req, res) => {
    const { email, password } = req.body
    const { isError, error } = checkEmpty({ email, password })
    if (isError) {
        return res.status(400).json({ message: "All Field is Required", error })
    }
    const result = await Tenant.findOne({ email })
    if (!result) {
        return res.status(400).json({ message: "Invalid Credientials" })
    }
    const isVerify = await bcrypt.compare(password, result.password)
    if (!isVerify) {
        return res.status(401).json({ message: "Invalid Credientials" })
    }
    //  JWT
    const Token = JWT.sing({ _id: result._id, name: result.name }, process.env.JWT_KEY, { expiresIn: "180d" })

    /// Cooke
    res.cookie("tenant", Token, {
        maxAge: 86400000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "tenant"
    })
    res.json({
        message: "Tenant Login Success", result: {
            _id: result._id,
            name: result.name,
            email: result.email,
            role: result.role,
            mobile: result.role
        }
    })
})


exports.getTenantProfile = asyncHandler(async (req, res) => {
    const result = await SocietyAdmin.findById(req.user);
    if (!result) {
        return res.status(408).json({ message: "Tenant not found" });
    }

    res.json({ message: "Tenant Profile fetch success", result });
});

exports.updateStatus = asyncHandler(async (req, res) => {
    const { status } = req.body
    const { id } = req.params
    const x = await Complaint.findById(id)
    if (!x) {
        return res.status(400).json({ messages: "Complaint Not  Found...." })
    }
    await Complaint.findByIdAndUpdate(id, { status })
    res.status(200).json({ message: "Complaint Update Succes...." })
})
