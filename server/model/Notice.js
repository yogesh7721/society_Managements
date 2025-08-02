const mongoose = require("mongoose")

const NoticeSchema = new mongoose.Schema({
    // name: { type: String, },
    title: { type: String },
    category: { type: String },
    date: { type: String },
    description: { type: String },
    expireDate: { type: String },
    role: { type: String, default: "notice" },
},
    { timestamps: true }

)
module.exports = mongoose.model("notice", NoticeSchema)
