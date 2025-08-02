const asynchandler = require("express-async-handler")
const { checkEmpty } = require("../utils/checkEmpty")
const Auth = require("../model/Auth")
const JWT = require("jsonwebtoken")
const validator = require("validator")
const bcrypt = require("bcrypt")
const sendEmail = require("../utils/email")
const SocietyAdmin = require("../model/SocietyAdmin")

exports.AdminRegister = asynchandler(async (req, res) => {
    const { name, email, mobile, gender, password } = req.body
    const { error, isError } = checkEmpty({ name, email, mobile, password, gender })
    if (isError) {
        return res.status(400).json({ message: "All Field is Required", error })
    }
    const result = await Auth.findOne({ email })
    if (result) {
        return res.status(400).json({ message: "Email Already Exit...!" })
    }
    if (!validator.isEmail(email)) {
        return res.status(400).json({ message: "Invalid Crediential" })
    }
    if (!validator.isStrongPassword(password)) {
        return res.status(400).json({ message: "Provide Strong Password" })
    }
    const hash = await bcrypt.hash(password, 10)
    await Auth.create({ name, email, mobile, gender, role: "admin", password: hash })

    // await sendEmail({
    //     email: email,
    //     subject: "Your Registration Successfully",
    //     message: `Your Registration is Successfully 💐💐
    //     your Email - ${email}.
    //     your password- ${password}`
    // })

    res.json({ message: "Admin Register Success..." })
})

exports.AdminLogin = asynchandler(async (req, res) => {
    const { email, password } = req.body
    const { isError, error } = checkEmpty({ email, password })
    if (isError) {
        return res.status(400).json({ message: "All Fields is Required", error })
    }
    const result = await Auth.findOne({ email })
    if (!result) {
        return res.status(400).json({ message: "Invalid Credientials" })
    }
    const isVerify = await bcrypt.compare(password, result.password)
    if (!isVerify) {
        return res.status(401).json({ message: "Invalid Crediential" })
    }

    //jWT
    const Token = JWT.sign({ _id: result._id, name: result.name }, process.env.JWT_KEY, { expiresIn: "180d" })

    //Cookie
    res.cookie("admin", Token, {
        maxAge: 86400000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production"
    })

    res.json({
        message: "Admin Login Success", result: {
            _id: result._id,
            name: result.name,
            email: result.email,
            role: result.role,
            mobile: result.role
        }
    })
})

exports.AdminLogout = asynchandler(async (req, res) => {
    res.clearCookie("admin")
    res.json({ message: "Admin Logout Success" })
})


// --------- Society Admin

exports.SocietyAdminRegister = asynchandler(async (req, res) => {
    const { name, email, mobile, gender, password } = req.body
    const { error, isError } = checkEmpty({ name, email, mobile, password, gender })
    if (isError) {
        return res.status(400).json({ message: "All Field is Required", error })
    }
    const result = await Auth.findOne({ email })
    if (result) {
        return res.status(400).json({ message: "Email Already Exit...!" })
    }
    if (!validator.isEmail(email)) {
        return res.status(400).json({ message: "Invalid Crediential" })
    }
    if (!validator.isStrongPassword(password)) {
        return res.status(400).json({ message: "Provide Strong Password" })
    }
    const hash = await bcrypt.hash(password, 10)
    await Auth.create({ name, email, mobile, gender, role: "society-admin", password: hash })

    // await sendEmail({
    //     email: email,
    //     subject: "Your Registration Successfully",
    //     message: `Your Registration is Successfully 💐💐
    //     your Email - ${email}.
    //     your password- ${password}`
    // })

    res.json({ message: "Society Admin Register Success..." })
})

exports.SocietyAdminLogin = asynchandler(async (req, res) => {
    const { email, password } = req.body
    const { isError, error } = checkEmpty({ email, password })
    if (isError) {
        return res.status(400).json({ message: "All Fields is Required", error })
    }
    const result = await Auth.findOne({ email })
    if (!result) {
        return res.status(400).json({ message: "Invalid Credientials" })
    }
    const isVerify = await bcrypt.compare(password, result.password)
    if (!isVerify) {
        return res.status(401).json({ message: "Invalid Crediential" })
    }

    //jWT
    const Token = JWT.sign({ _id: result._id, name: result.name }, process.env.JWT_KEY, { expiresIn: "180d" })

    //Cookie
    res.cookie("Societyadmin", Token, {
        maxAge: 86400000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production"
    })

    res.json({
        message: "Society-Admin Login Success", result: {
            _id: result._id,
            name: result.name,
            email: result.email,
            role: result.role,
            mobile: result.role
        }
    })
})


exports.SocietyAdminLogout = asynchandler(async (req, res) => {
    res.clearCookie("societyadmin")
    res.json({ message: "SocietyAdmin Logout Success" })
})


//// Tenant Register,login,logout
exports.TenantRegister = asynchandler(async (req, res) => {
    const { name, email, mobile, gender, flatNumber, date, paymentAmount, maintenanceAmount, paymentStatus, paymentDate, moveindate, moveoutdate, type, password, } = req.body

    const { isError, error } = checkEmpty({ name, email, mobile, gender, flatNumber, date, paymentAmount, maintenanceAmount, paymentStatus, paymentDate, moveindate, moveoutdate, type, password, })
    if (isError) {
        return res.status(400).json({ message: "All Field is Required", error })
    }
    const result = await SocietyAdmin.findOne({ email })
    if (result) {
        return res.status(400).json({ message: "Email Already Exit...!" })
    }
    ///
    const existingTenant = await SocietyAdmin.findOne({ flatNumber });
    if (existingTenant) {
        return res.status(400).json({ message: 'This flat is already booked.' });
    }
    // const newTenant = new SocietyAdmin({ name, email, mobile, gender, flatNumber, date, paymentAmount, maintenanceAmount, paymentStatus, paymentDate, moveindate, moveoutdate, type, password, });
    // await newTenant.save();
    //
    if (!validator.isEmail(email)) {
        return res.status(400).json({ message: "Invalid Crediential" })
    }
    if (!validator.isStrongPassword(password)) {
        return res.status(400).json({ message: "Provide Strong Password" })
    }
    const hash = await bcrypt.hash(password, 10)
    await sendEmail({
        to: email,
        subject: "Your Registration Successfully",
        message: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <title>Welcome to Skillhub</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
        body {
            margin: 0;
            padding: 0;
            background-color: #f4f6f8;
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: #333;
        }

        .container {
            max-width: 600px;
            margin: 40px auto;
            background-color: #ffffff;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
        }

        .header {
            background: linear-gradient(90deg, #0077ff, #00c6ff);
            color: #ffffff;
            padding: 30px;
            text-align: center;
        }

        .header h1 {
            margin: 0;
            font-size: 28px;
            letter-spacing: 0.5px;
        }

        .content {
            padding: 30px;
        }

        .content h2 {
            font-size: 22px;
            color: #2c3e50;
        }

        .content p {
            font-size: 16px;
            line-height: 1.6;
            margin-bottom: 15px;
        }

        .credentials {
            background-color: #f0f7ff;
            border-left: 4px solid #0077ff;
            padding: 20px;
            margin: 25px 0;
            border-radius: 6px;
        }

        .credentials p {
            margin: 6px 0;
            font-size: 15px;
        }

        .button {
            display: inline-block;
            margin-top: 20px;
            padding: 12px 25px;
            background-color: #0077ff;
            color: white;
            text-decoration: none;
            border-radius: 6px;
            font-weight: bold;
        }

        .footer {
            background-color: #f0f0f0;
            text-align: center;
            padding: 15px;
            font-size: 13px;
            color: #666;
        }

        .footer a {
            color: #0077ff;
            text-decoration: none;
        }

        @media only screen and (max-width: 600px) {

            .content,
            .header {
                padding: 20px;
            }

            .button {
                padding: 10px 20px;
            }
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h1>Welcome to Society 🎉</h1>
        </div>
        <div class="content">
            <h2>Hi ${name},</h2>
            <p>
                We're thrilled to welcome you as a <strong>Society Tenant</strong> at Skillhub.
                Your registration was successful and your login credentials are ready to go!
            </p>

            <div class="credentials">
                <h3>Your Credentials</h3>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Password:</strong> ${password}</p>
            </div>

            <p>
                You can now log in and start managing your dashboard, tenants, payments, and more.
            </p>

            <a href="https://yourapp.com/login" class="button">Login Now</a>

            <p style="margin-top: 30px;">
                If you have any questions, feel free to reach out to our support team at
                <a href="mailto:support@skillhub.com">support@skillhub.com</a>.
            </p>
        </div>
        <div class="footer">
            © ${new Date().getFullYear()} Skillhub. All rights reserved. | <a href="https://yourapp.com">Visit
                Website</a>
        </div>
    </div>
</body>

</html>`
    })

    await SocietyAdmin.create({ name, email, mobile, gender, flatNumber, date, paymentAmount, maintenanceAmount, paymentStatus, paymentDate, moveindate, moveoutdate, type, password: hash })
    res.json({ message: "Tenant Register Success..." })
})

exports.TenantLogin = asynchandler(async (req, res) => {
    const { email, password } = req.body

    const { isError, error } = checkEmpty({ email, password })
    if (isError) {
        return res.status(400).json({ message: "All Fields is Required", error })
    }
    const result = await SocietyAdmin.findOne({ email })
    if (!result) {
        return res.status(400).json({ message: "Invalid Credientials" })
    }
    const isVerify = await bcrypt.compare(password, result.password)
    if (!isVerify) {
        return res.status(401).json({ message: "Invalid Crediential" })
    }

    //jWT
    const Token = JWT.sign({ _id: result._id, name: result.name }, process.env.JWT_KEY, { expiresIn: "180d" })

    //Cookie
    res.cookie("tenant", Token, {
        maxAge: 86400000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production"
    })

    res.json({
        message: "Tenant Login Success", result: {
            _id: result._id,
            name: result.name,
            email: result.email,
            mobile: result.mobile,
            gender: result.gender,
            flatNumber: result.flatNumber,
            date: result.date,
            paymentAmount: result.paymentAmount,
            maintenanceAmount: result.maintenanceAmount,
            paymentStatus: result.paymentStatus,
            paymentDate: result.paymentDate,
            moveindate: result.moveindate,
            moveoutdate: result.moveoutdate,
            type: result.type,
            token: Token
        }
    })
})

// exports.TenantUpdate = asynchandler(async (req, res) => {
//     const tenantId = req.params.id
//     const { name, email, mobile, gender, flatNumber, date, paymentAmount, maintenanceAmount, paymentStatus, paymentDate, moveindate, moveoutdate } = req.body
//     const tenant = await SocietyAdmin.findById(tenantId)
//     if (!tenant) {
//         return res.status(404).json({ message: "Tenant not Update" })
//     }
//     res.status(200).json({ message: "Tenant Update Success..." })
// })

exports.TenantUpdate = asynchandler(async (req, res) => {
    const { id } = req.params
    await SocietyAdmin.findByIdAndUpdate(id, req.body)
    res.json({ message: "tenant Update Success...!" })
})

exports.TenantLogout = asynchandler(async (req, res) => {
    res.clearCookie("tenant")
    res.json({ message: "Tenant Logout Success !" })
})
