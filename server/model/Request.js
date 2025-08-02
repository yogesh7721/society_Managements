const mongoose = require("mongoose")

const RequestSchema = new mongoose.Schema({
    tenantId: { type: mongoose.Types.ObjectId, ref: "tenant" },
    reson: { type: String, },
    date: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ["Pending", "Processing", "Complete", "Rejected",], default: "Pending" },

    // adminId: { type: mongoose.Types.ObjectId, ref: "member" },
},
    { timestamps: true }

)
module.exports = mongoose.model("Request", RequestSchema)



