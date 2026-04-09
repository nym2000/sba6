import { ProductData } from "../models/Product";
import { apiError, NetworkError } from "../utils/errorHandler";

const BASE_URL = "https://dummyjson.com";

interface ProductsResponse {
    products: ProductData[];
    total: number;
    skip: number;
    limit: number;
}

export async function fetchProducts(limit: number = 10): Promise<ProductData[]> {
    try {
        var response = await fetch(`${BASE_URL}/products?limit=${limit}`);

        if (!response.ok) {
            throw new apiError(`Failed to fetch products`, response.status);
        }

        var data: ProductsResponse = await response.json();
        return data.products;
    } catch (error) {
        if (error instanceof apiError) {
            throw error;
        }
        throw new NetworkError(`Could not reach the API: ${(error as Error).message}`);
    }
}

export async function fetchProductById(id: number): Promise<ProductData> {
    try {
        var response = await fetch(`${BASE_URL}/products/${id}`);

        if (!response.ok) {
            throw new apiError(`Product with id ${id} not found`, response.status);
        }

        var data: ProductData = await response.json();
        return data;
    } catch (error) {
        if (error instanceof apiError) {
            throw error;
        }
        throw new NetworkError(`Could not reach the API: ${(error as Error).message}`);
    }
}