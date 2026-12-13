const notFoundHandler = (req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
};

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    console.error("Server Error:", err);

    if (err.name === "MulterError") {
        const status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
        return res.status(status).json({
            success: false,
            message: status === 413 ? "File must be 5 MB or smaller" : "File upload error",
        });
    }

    if (err.status === 400 && err.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Request body contains invalid JSON",
        });
    }

    if (err.status === 400 && err.message === "Only JPG, JPEG, PNG and PDF files are allowed") {
        return res.status(400).json({
            success: false,
            message: err.message,
        });
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid resource identifier",
        });
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error",
    });
};

module.exports = { notFoundHandler, errorHandler };
