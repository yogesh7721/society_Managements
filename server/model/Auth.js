const mongoose = require("mongoose")

const adminSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    gender: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "society-admin"] },

    adminId: { type: mongoose.Types.ObjectId, ref: "auths" },
},
    { timestamps: true }

)
module.exports = mongoose.model("auth", adminSchema)