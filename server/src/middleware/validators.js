const { body, param, query } = require("express-validator");

const validateRequest = require("./validateRequest");

const validateRegister = [
    body("name")
        .isString().withMessage("Name must be text")
        .bail()
        .trim()
        .isLength({ min: 2, max: 100 }).withMessage("Name must be between 2 and 100 characters"),
    body("email")
        .isEmail().withMessage("Enter a valid email address")
        .normalizeEmail(),
    body("password")
        .isString().withMessage("Password must be text")
        .bail()
        .isLength({ min: 6, max: 128 }).withMessage("Password must be between 6 and 128 characters"),
    validateRequest,
];

const validateLogin = [
    body("email")
        .isEmail().withMessage("Enter a valid email address")
        .normalizeEmail(),
    body("password")
        .isString().withMessage("Password is required")
        .bail()
        .notEmpty().withMessage("Password is required"),
    validateRequest,
];

const validateGoogleLogin = [
    body("credential")
        .isString().withMessage("Google credential is required")
        .bail()
        .notEmpty().withMessage("Google credential is required"),
    validateRequest,
];

const validateForgotPassword = [
    body("email")
        .isEmail().withMessage("Enter a valid email address")
        .normalizeEmail(),
    validateRequest,
];

const validateResetPassword = [
    param("token")
        .matches(/^[a-f0-9]{64}$/i).withMessage("Reset token is invalid"),
    body("password")
        .isString().withMessage("Password must be text")
        .bail()
        .isLength({ min: 6, max: 128 }).withMessage("Password must be between 6 and 128 characters"),
    body("confirmPassword")
        .custom((value, { req }) => value === req.body.password)
        .withMessage("Passwords do not match"),
    validateRequest,
];

const validateProfile = [
    body("phone")
        .optional()
        .isString().withMessage("Phone number must be text")
        .bail()
        .matches(/^\+?[0-9\s()-]{7,20}$/).withMessage("Enter a valid phone number"),
    body("categories")
        .optional()
        .isArray({ max: 20 }).withMessage("Choose no more than 20 service categories"),
    body("categories.*")
        .isString().withMessage("Each category must be text")
        .bail()
        .trim()
        .notEmpty().withMessage("Categories cannot be empty")
        .isLength({ max: 80 }).withMessage("Categories must be 80 characters or fewer"),
    body("skills")
        .optional()
        .isArray({ max: 50 }).withMessage("Add no more than 50 skills"),
    body("skills.*")
        .isString().withMessage("Each skill must be text")
        .bail()
        .trim()
        .notEmpty().withMessage("Skills cannot be empty")
        .isLength({ max: 80 }).withMessage("Skills must be 80 characters or fewer"),
    body("experience")
        .optional()
        .isFloat({ min: 0, max: 80 }).withMessage("Experience must be between 0 and 80 years")
        .toFloat(),
    body("location")
        .optional()
        .isObject().withMessage("Location must be an object"),
    body("location.city")
        .optional()
        .isString().withMessage("City must be text")
        .bail()
        .trim()
        .isLength({ max: 100 }).withMessage("City must be 100 characters or fewer"),
    body("location.state")
        .optional()
        .isString().withMessage("State must be text")
        .bail()
        .trim()
        .isLength({ max: 100 }).withMessage("State must be 100 characters or fewer"),
    body("location.pincode")
        .optional()
        .isString().withMessage("Pincode must be text")
        .bail()
        .trim()
        .matches(/^[A-Za-z0-9 -]{3,12}$/).withMessage("Enter a valid pincode"),
    validateRequest,
];

const validateDocumentType = [
    body("type")
        .isIn(["aadhaar", "pan", "address_proof", "other"])
        .withMessage("Choose a valid document type"),
    validateRequest,
];

const validateAdminList = [
    query("search")
        .optional()
        .isString().withMessage("Search must be text")
        .bail()
        .isLength({ max: 100 }).withMessage("Search must be 100 characters or fewer"),
    query("status")
        .optional()
        .isIn(["draft", "pending", "approved", "rejected"])
        .withMessage("Choose a valid application status"),
    query("page")
        .optional()
        .isInt({ min: 1, max: 1000000 }).withMessage("Page must be a positive integer"),
    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 }).withMessage("Limit must be between 1 and 100"),
    validateRequest,
];

const validateMongoId = [
    param("id").isMongoId().withMessage("ID must be a valid MongoDB ID"),
    validateRequest,
];

const validateReject = [
    body("rejectionRemark")
        .isString().withMessage("Rejection remark is required")
        .bail()
        .trim()
        .isLength({ min: 1, max: 1000 }).withMessage("Rejection remark must be between 1 and 1000 characters"),
    validateRequest,
];

module.exports = {
    validateRegister,
    validateLogin,
    validateGoogleLogin,
    validateForgotPassword,
    validateResetPassword,
    validateProfile,
    validateDocumentType,
    validateAdminList,
    validateMongoId,
    validateReject,
};
