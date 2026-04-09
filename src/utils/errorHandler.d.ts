export declare class apiError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number);
}
export declare class NetworkError extends Error {
    constructor(message: string);
}
export declare function handleError(error: unknown): void;
//# sourceMappingURL=errorHandler.d.ts.map