const test = require("node:test");
const assert = require("node:assert/strict");

const {
    validateRegister,
    validateProfile,
} = require("../src/middleware/validators");
const { notFoundHandler, errorHandler } = require("../src/utils/apiErrors");

const runValidation = async (validators, req) => {
    for (const validator of validators) {
        if (typeof validator.run === "function") {
            await validator.run(req);
        }
    }

    const middleware = validators[validators.length - 1];
    const response = resRecorder();
    middleware(req, response, () => {
        response.nextCalled = true;
    });
    return response;
};

const resRecorder = () => ({
    statusCode: 200,
    body: undefined,
    status(code) {
        this.statusCode = code;
        return this;
    },
    json(body) {
        this.body = body;
        return this;
    },
});

test("registration validation accepts good input and normalizes fields", async () => {
    const req = {
        body: { name: "  Alex Smith ", email: "ALEX@example.com", password: "secret1" },
        params: {},
        query: {},
    };
    const res = await runValidation(validateRegister, req);

    assert.equal(res.nextCalled, true);
    assert.equal(req.body.name, "Alex Smith");
    assert.equal(req.body.email, "alex@example.com");
});

test("registration validation returns structured errors for invalid fields", async () => {
    const req = {
        body: { name: " ", email: "not-an-email", password: "123" },
        params: {},
        query: {},
    };
    const res = await runValidation(validateRegister, req);

    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
    assert.ok(res.body.errors.some(({ field }) => field === "name"));
    assert.ok(res.body.errors.some(({ field }) => field === "email"));
    assert.ok(res.body.errors.some(({ field }) => field === "password"));
});

test("profile validation rejects out-of-range experience", async () => {
    const req = {
        body: { experience: -1 },
        params: {},
        query: {},
    };
    const res = await runValidation(validateProfile, req);

    assert.equal(res.statusCode, 400);
    assert.ok(res.body.errors.some(({ field }) => field === "experience"));
});

test("unknown routes return the standard JSON error shape", () => {
    const res = resRecorder();
    notFoundHandler({}, res);

    assert.equal(res.statusCode, 404);
    assert.deepEqual(res.body, {
        success: false,
        message: "Route not found",
    });
});

test("unexpected errors do not expose internal messages", () => {
    const res = resRecorder();
    errorHandler(new Error("database credentials leaked"), {}, res, () => {});

    assert.equal(res.statusCode, 500);
    assert.deepEqual(res.body, {
        success: false,
        message: "Internal server error",
    });
});

test("oversized uploads return a safe size error", () => {
    const res = resRecorder();
    errorHandler({ name: "MulterError", code: "LIMIT_FILE_SIZE" }, {}, res, () => {});

    assert.equal(res.statusCode, 413);
    assert.deepEqual(res.body, {
        success: false,
        message: "File must be 5 MB or smaller",
    });
});
