export function ErrorSummary({ message }) {
    if (!message) return null;

    return (
        <div
            role="alert"
            className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
            {message}
        </div>
    );
}

export function FieldError({ id, message }) {
    if (!message) return null;

    return (
        <p id={id} role="alert" className="mt-1 text-sm text-red-600">
            {message}
        </p>
    );
}
