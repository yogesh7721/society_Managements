const mongoose = require('mongoose');

const securityGuardSchema = new mongoose.Schema({
    name: { type: String, required: true, },
    email: { type: String, required: true, },
    mobile: { type: String, required: true, },
    password: { type: String, },
    shift: { type: String, enum: ['morning', 'afternoon', 'night'], required: true },
},
    {
        timestamps: true,
    });

module.exports = mongoose.model('SecurityGuard', securityGuardSchema);
