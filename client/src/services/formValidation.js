const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s()-]{7,20}$/;
const pincodePattern = /^[A-Za-z0-9 -]{3,12}$/;

export const validateEmail = (value) =>
    emailPattern.test(value.trim()) ? "" : "Enter a valid email address.";

export const validatePassword = (value) => {
    if (value.length < 6) return "Password must be at least 6 characters.";
    if (value.length > 128) return "Password must be 128 characters or fewer.";
    return "";
};

export const validateRegistration = ({ name, email, password, confirmPassword }) => {
    const errors = {};
    const trimmedName = name.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
        errors.name = "Name must be between 2 and 100 characters.";
    }

    errors.email = validateEmail(email);
    if (!errors.email) delete errors.email;

    errors.password = validatePassword(password);
    if (!errors.password) delete errors.password;

    if (password !== confirmPassword) {
        errors.confirmPassword = "Passwords do not match.";
    }

    return errors;
};

export const validateLogin = ({ email, password }) => {
    const errors = {};
    const emailError = validateEmail(email);
    if (emailError) errors.email = emailError;
    if (!password) errors.password = "Password is required.";
    return errors;
};

export const validateResetPassword = ({ password, confirmPassword }) => {
    const errors = {};
    const passwordError = validatePassword(password);
    if (passwordError) errors.password = passwordError;
    if (password !== confirmPassword) {
        errors.confirmPassword = "Passwords do not match.";
    }
    return errors;
};

export const validateProfile = (form) => {
    const errors = {};

    if (form.phone && !phonePattern.test(form.phone.trim())) {
        errors.phone = "Enter a valid phone number.";
    }
    if (form.experience !== "" && (
        !Number.isFinite(Number(form.experience)) ||
        Number(form.experience) < 0 ||
        Number(form.experience) > 80
    )) {
        errors.experience = "Experience must be between 0 and 80 years.";
    }
    if (form.categories.length > 20 || form.categories.some((item) => !item.trim() || item.length > 80)) {
        errors.categories = "Add up to 20 non-empty categories, each 80 characters or fewer.";
    }
    if (form.skills.length > 50 || form.skills.some((item) => !item.trim() || item.length > 80)) {
        errors.skills = "Add up to 50 non-empty skills, each 80 characters or fewer.";
    }
    if (form.location.city.length > 100) errors["location.city"] = "City must be 100 characters or fewer.";
    if (form.location.state.length > 100) errors["location.state"] = "State must be 100 characters or fewer.";
    if (form.location.pincode && !pincodePattern.test(form.location.pincode.trim())) {
        errors["location.pincode"] = "Enter a valid pincode.";
    }

    return errors;
};

export const validateUpload = (file, extensions) => {
    if (!file) return "Please choose a file.";
    if (file.size > 5 * 1024 * 1024) return "File must be 5 MB or smaller.";
    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!extension || !extensions.includes(`.${extension}`)) {
        return `Choose a supported file (${extensions.join(", ")}).`;
    }
    return "";
};

export const getApiErrorDetails = (error, fallback = "Something went wrong. Please try again.") => {
    const responseData = error?.response?.data;
    const fields = {};

    for (const fieldError of responseData?.errors || []) {
        if (fieldError.field && fieldError.message) {
            const field = fieldError.field.replace(/\.\d+$/, "");
            fields[field] = fieldError.message;
        }
    }

    return {
        message: error?.userMessage || responseData?.message || fallback,
        fields: Object.keys(error?.fieldErrors || {}).length
            ? error.fieldErrors
            : fields,
    };
};
