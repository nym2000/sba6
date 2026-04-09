"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchProducts = fetchProducts;
exports.fetchProductById = fetchProductById;
const errorHandler_1 = require("../utils/errorHandler");
const BASE_URL = "https://dummyjson.com";
async function fetchProducts(limit = 10) {
    try {
        var response = await fetch(`${BASE_URL}/products?limit=${limit}`);
        if (!response.ok) {
            throw new errorHandler_1.apiError(`Failed to fetch products`, response.status);
        }
        var data = await response.json();
        return data.products;
    }
    catch (error) {
        if (error instanceof errorHandler_1.apiError) {
            throw error;
        }
        throw new errorHandler_1.NetworkError(`Could not reach the API: ${error.message}`);
    }
}
async function fetchProductById(id) {
    try {
        var response = await fetch(`${BASE_URL}/products/${id}`);
        if (!response.ok) {
            throw new errorHandler_1.apiError(`Product with id ${id} not found`, response.status);
        }
        var data = await response.json();
        return data;
    }
    catch (error) {
        if (error instanceof errorHandler_1.apiError) {
            throw error;
        }
        throw new errorHandler_1.NetworkError(`Could not reach the API: ${error.message}`);
    }
}
//# sourceMappingURL=apiService.js.map