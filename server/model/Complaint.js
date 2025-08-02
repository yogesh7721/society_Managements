



const mongoose = require("mongoose")

const ComplaintSchema = new mongoose.Schema({
    tenantId: { type: mongoose.Types.ObjectId, ref: "member", required: true },
    title: { type: String, required: true },

    description: { type: String },
    status: { type: String, enum: ["Pending", "Processing", "Complete", "Rejected",], default: "Pending" },
},
    { timestamps: true }

)
module.exports = mongoose.model("complaint", ComplaintSchema)



