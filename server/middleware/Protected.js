

const jwt = require("jsonwebtoken");

exports.TenantProtected = (req, res, next) => {
    const { tenant } = req.cookies;

    if (!tenant) {
        return res.status(401).json({ message: "No Cookie Found...!" });
    }

    jwt.verify(tenant, process.env.JWT_KEY, (error, decode) => {
        if (error) {
            console.log("JWT Error:", error);
            return res.status(401).json({ message: "Invalid Token" });
        }
        console.log("decode", decode);

        req.tenant = decode._id;
        // console.log("✅ req.user from token:", req.user);
        next();
    });
};

exports.SocietyAdminProtected = (req, res, next) => {
    const { Societyadmin } = req.cookies;

    if (!Societyadmin) {
        return res.status(401).json({ message: "No Cookie Found...!" });
    }

    jwt.verify(Societyadmin, process.env.JWT_KEY, (error, decode) => {
        if (error) {
            console.log("JWT Error:", error);
            return res.status(401).json({ message: "Invalid Token" });
        }

        req.user = decode._id;
        console.log("✅ req.user from token:", req.user);
        next();
    });
};
