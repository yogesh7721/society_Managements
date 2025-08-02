
import mongoose from "mongoose";

const visitorSchema = new mongoose.Schema({
    name: { type: String, required: true, },
    mobile: { type: String, required: true, },
    flatNumber: { type: String, required: true, },
    reason: { type: String, required: true, },
    checkInTime: { type: Date, default: Date.now, },
    checkOutTime: Date,
    approvedByResident: { type: Boolean, default: false, },
    securityGuard: { type: mongoose.Schema.Types.ObjectId, ref: "SecurityGuard", },
});

module.exports = mongoose.model("Visitor", visitorSchema);


