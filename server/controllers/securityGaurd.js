const asyncHandler = require("express-async-handler")
const SecurityGaurd = require("../model/SecurityGaurd")
const { checkEmpty } = require("../utils/checkEmpty")
const validator = require("validator")
const bcrypt = require("bcrypt")
const sendEmail = require("../utils/email")
const JWT = require('jsonwebtoken')

exports.SecurityGaurdRegister = asyncHandler(async (req, res) => {
    const { name, email, mobile, shift, password } = req.body

    const { isError, error } = checkEmpty({ name, email, mobile, shift, password })
    if (isError) {
        return res.status(400).json({ message: "All Field is Required", error })
    }
    const result = await SecurityGaurd.findOne({ email })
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
    await sendEmail({
        to: email,
        subject: "Your Registration Successfully",
        message: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <title>Welcome to Your Security Dashboard</title>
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
            background: linear-gradient(90deg, #0f9d58, #34a853);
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
            background-color: #e8f5e9;
            border-left: 4px solid #0f9d58;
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
            background-color: #0f9d58;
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
            color: #0f9d58;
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
            <h1>Welcome to Society Security Team 👮</h1>
        </div>
        <div class="content">
            <h2>Hi ${name},</h2>
            <p>
                Welcome aboard! You have successfully registered as a <strong>Security Guard</strong> for our society.
                Your login credentials are now active and ready to use.
            </p>

            <div class="credentials">
                <h3>Your Login Details</h3>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Password:</strong> ${password}</p>
            </div>

            <p>
                Please log in to your security dashboard to start managing gate entries, shifts, and visitor logs efficiently.
            </p>

            <a href="https://yourapp.com/security/login" class="button">Login to Dashboard</a>

            <p style="margin-top: 30px;">
                If you face any issues or have questions, contact the admin team at
                <a href="mailto:support@skillhub.com">support@skillhub.com</a>.
            </p>
        </div>
        <div class="footer">
            © ${new Date().getFullYear()} Skillhub. All rights reserved. | 
            <a href="https://yourapp.com">Visit Website</a>
        </div>
    </div>
</body>

</html>`
    })

    await SecurityGaurd.create({ name, email, mobile, shift, password: hash })
    res.json({ message: "SecurityGaurd Register Success..." })
})


exports.SecurityGaurdLogin = asyncHandler(async (req, res) => {
    const { email, password } = req.body
    console.log(req.body);

    const { isError, error } = checkEmpty({ email, password })
    if (isError) {
        return res.status(400).json({ message: "All Fields is Required", error })
    }
    const result = await SecurityGaurd.findOne({ email })
    console.log(result)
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
        secure: process.env.NODE_ENV === "securityGaurd"
    })

    res.json({
        message: "SecurityGaurd Login Success", result: {
            _id: result._id,
            name: result.name,
            email: result.email,
            mobile: result.mobile,
            shift: result.shift,
        }
    })
})

exports.SecurityGaurdLogout = asyncHandler(async (req, res) => {
    res.clearCookie("security")
    res.json({ message: "SecurityGaurd Logout Success !" })
})


exports.getSecurity = asyncHandler(async (req, res) => {
    const result = await SecurityGaurd.find()
    res.json({ message: "Security Fetch Success", result })
})
