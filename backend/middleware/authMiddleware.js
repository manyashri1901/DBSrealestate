// middleware/authMiddleware.js
import jwt from "jsonwebtoken";
// --- 1. AUTHENTICATION MIDDLEWARE ---
export const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next(); // Successfully authenticated, move to the next middleware
    } catch (err) {
        // Token is invalid (expired, wrong secret, etc.)
        return res.status(403).json({ message: "Invalid token" });
    }
};

// --- 2. AUTHORIZATION MIDDLEWARE (ROLE CHECK) ---
// This middleware ASSUMES verifyToken has already run and set req.user.
export const verifyAdmin = (req, res, next) => {
    // Check if req.user exists and if the role is 'admin'
    if (req.user && req.user.role === "admin") {
        next(); // User is an admin, proceed to the controller
    } else {
        // 403 Forbidden: User is logged in but lacks admin role
        return res.status(403).json({ message: "Forbidden: Admin access required" });
    }
};