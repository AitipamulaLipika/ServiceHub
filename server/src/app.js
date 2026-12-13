const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const { notFoundHandler, errorHandler } = require("./utils/apiErrors");

dotenv.config();

connectDB();

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://service-hub-tan.vercel.app",
   "https://service-hub-lake.vercel.app",
    process.env.FRONTEND_URL
];

app.use(
    cors({
        origin: function (origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
            } else {
                callback(null, false);
            }
        },
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/providers", require("./routes/providerRoutes"));

app.use(
    "/api/providers/documents",
    require("./routes/documentRoutes")
);

app.use(
    "/api/admin",
    require("./routes/adminRoutes")
);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "ServiceHub API is running",
    });
});

const PORT = process.env.PORT || 5000;

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});