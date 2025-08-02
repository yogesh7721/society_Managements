
const cookieParser = require("cookie-parser")
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
require('dotenv').config();
const path = require("path")

const app = express()
app.use(cookieParser())

app.use(cors({
    origin: true,
    credentials: true
}))

// Middleware
app.use(express.json()); // For JSON requests

app.use("/api/auth", require("./routes/Auth.routes"))
app.use("/api/admin", require("./routes/Admin.routes"))
app.use("/api/societyadmin", require("./routes/SocietyAdmin"))
app.use("/api/tenant", require("./routes/Tenant.routes"))
app.use("/api/security", require("./routes/SecurityGaurd"))

app.use((req, res) => {
    res.status(404).json({ message: "Resource Not Found...!" })
})

mongoose.connect(process.env.MONGO_URL)

mongoose.connection.once("open", () => {
    console.log("MONGO CONNEECTED")
    app.listen(process.env.PORT, console.log("SERVER RUNNING  🏃‍♂️ "))
})