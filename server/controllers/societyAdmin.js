
const asyncHandler = require("express-async-handler");
const { checkEmpty } = require("../utils/checkEmpty");
const Notice = require("../model/Notice");
const SocietyMember = require("../model/SocietyAdmin");
// const Tenant = require("../model/Tenant");
const SocietyAdmin = require("../model/SocietyAdmin");
const Complaint = require("../model/Complaint");

exports.CreateNotice = asyncHandler(async (req, res) => {
    const { title, description, date, category, expireDate } = req.body;

    const { isError, error } = checkEmpty({ title, description, date, category, expireDate, });

    if (isError) {
        return res.status(400).json({ message: "All fields are required", error });
    }
    // Create new notice
    const notice = await Notice.create({ title, description, date, category, expireDate, });

    res.status(201).json({ message: "Notice created successfully", notice });
});

exports.getAllComplaint = asyncHandler(async (req, res) => {
    const result = await Complaint.find().populate("tenantId")
    res.json({ message: " Fetch all Complaint Success...", result })
    console.log(result, "dkjdhk");

})


// exports.getViewSelfComplaint = asyncHandler(async (req, res) => {
//     const tenantComplaintId = req.params.id;
//     const complaint = await SocietyAdmin.findById(tenantComplaintId)
//     if (!complaint) {
//         return res.status(404).json({ message: "Tenant self Complaint not Found...." })
//     }
//     res.status(200).json({ message: " Fetch Tenant Self Complaint Success..." })
// })


exports.getAllNotice = asyncHandler(async (req, res) => {
    const result = await Notice.find()
    res.json({ message: "Notice Fetch Success...", result })
})

exports.getAllTenant = asyncHandler(async (req, res) => {
    const result = await SocietyAdmin.find()
    res.json({ message: "Tenant Fetch Success...", result })
})

exports.getPendingPayments = asyncHandler(async (req, res) => {
    try {
        const result = await SocietyAdmin.find({ paymentStatus: "Pending" });
        if (result.length === 0) {
            return res.status(200).json({ message: 'No pending payments 🎉' });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

exports.getAllPayments = asyncHandler(async (req, res) => {
    const result = await SocietyAdmin.find()
    res.json({ message: "Fetch All Payments", result })
})

exports.ViewTenantProfile = asyncHandler(async (req, res) => {
    const tenantId = req.params.id;

    const tenant = await SocietyAdmin.findById(tenantId);

    if (!tenant) {
        return res.status(404).json({ message: "Tenant not found" });
    }

    res.status(200).json({
        message: "Tenant Profile Fetch Success",
        tenant,
    });
});

// exports.ViewTenantProfile = asyncHandler(async (req, res) => {
//     const result = await SocietyAdmin.findById(req.params.id)
//     console.log(result)
//     res.json({ message: "Tenant Profile Fetch Success", result })
// })