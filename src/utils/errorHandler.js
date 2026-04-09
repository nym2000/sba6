"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkError = exports.apiError = void 0;
exports.handleError = handleError;
class apiError extends Error {
    statusCode;
    constructor(message, statusCode) {
        super(message);
        this.name = "apiError";
        this.statusCode = statusCode;
    }
}
exports.apiError = apiError;
class NetworkError extends Error {
    constructor(message) {
        super(message);
        this.name = "NetworkError";
    }
}
exports.NetworkError = NetworkError;
function handleError(error) {
    if (error instanceof apiError) {
        console.error(`[apiError ${error.statusCode}] ${error.message}`);
    }
    else if (error instanceof NetworkError) {
        console.error(`[NetworkError] ${error.message}`);
    }
    else if (error instanceof Error) {
        console.error(`[Error] ${error.message}`);
    }
    else {
        console.error("[Unknown Error] An unexpected error occurred.");
    }
}
//# sourceMappingURL=errorHandler.js.map