import test from "node:test";
import assert from "node:assert/strict";

import {
    getApiErrorDetails,
    validateEmail,
    validateLogin,
    validateProfile,
    validateRegistration,
    validateResetPassword,
    validateUpload,
} from "./formValidation.js";

test("registration validation accepts valid data and reports field errors", () => {
    assert.deepEqual(validateRegistration({
        name: "Alex Smith",
        email: "alex@example.com",
        password: "secret1",
        confirmPassword: "secret1",
    }), {});

    const errors = validateRegistration({
        name: " ",
        email: "not-an-email",
        password: "short",
        confirmPassword: "different",
    });
    assert.ok(errors.name);
    assert.ok(errors.email);
    assert.ok(errors.password);
    assert.ok(errors.confirmPassword);
});

test("login and reset validators reject invalid credentials", () => {
    assert.deepEqual(validateLogin({ email: "", password: "" }), {
        email: "Enter a valid email address.",
        password: "Password is required.",
    });
    assert.ok(validateResetPassword({
        password: "short",
        confirmPassword: "different",
    }).confirmPassword);
    assert.match(validateEmail("user@example.com"), /^$/);
});

test("profile validator enforces contact, experience, and list limits", () => {
    const errors = validateProfile({
        phone: "x",
        experience: 81,
        categories: Array(21).fill("Electrical"),
        skills: [],
        location: { city: "", state: "", pincode: "?" },
    });
    assert.ok(errors.phone);
    assert.ok(errors.experience);
    assert.ok(errors.categories);
    assert.ok(errors["location.pincode"]);
});

test("upload validation checks presence, extension, and size", () => {
    assert.match(validateUpload(null, [".pdf"]), /choose a file/i);
    assert.match(validateUpload({ name: "file.exe", size: 10 }, [".pdf"]), /supported file/i);
    assert.match(validateUpload({ name: "file.pdf", size: 5 * 1024 * 1024 + 1 }, [".pdf"]), /5 MB/i);
    assert.equal(validateUpload({ name: "file.pdf", size: 100 }, [".pdf"]), "");
});

test("API error details preserve safe message and map indexed field errors", () => {
    const result = getApiErrorDetails({
        response: {
            data: {
                message: "Please correct the highlighted fields",
                errors: [{ field: "categories.0", message: "Invalid category" }],
            },
        },
    });
    assert.equal(result.message, "Please correct the highlighted fields");
    assert.deepEqual(result.fields, { categories: "Invalid category" });
});
