class ApiError extends Error {
    status;
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}
export { ApiError };
//# sourceMappingURL=api.errors.js.map