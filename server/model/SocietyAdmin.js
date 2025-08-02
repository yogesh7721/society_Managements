const mongoose = require("mongoose")

const societyAdminSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    gender: { type: String, required: true },
    password: { type: String, required: true },
    date: { type: String, required: true },
    role: { type: String, default: "tenant" },
    adminId: { type: mongoose.Types.ObjectId, ref: "member" },
    flatNumber: { type: String, required: true, unique: true, },
    type: { type: String, required: true },
    moveindate: { type: String, required: true },
    moveoutdate: { type: String, required: true },
    maintenanceAmount: { type: Number },
    paymentAmount: { type: Number },
    paymentStatus: { type: String, enum: ["Pending", "Paid", "Overdue", "processing"], default: "Pending" },
    paymentDate: { type: String },
    amountDue: { type: Number, required: true, default: 0, },
    dueDate: { type: Date, },
    notes: { type: String, },
    title: { type: String },
    category: { type: String },
    description: { type: String },
    expireDate: { type: String },
    isbook: { type: Boolean, default: false }
},
    { timestamps: true }

)
module.exports = mongoose.model("member", societyAdminSchema)