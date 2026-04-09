export interface ProductData {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
}
export declare class Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    constructor(data: ProductData);
    displayDetails(): void;
    getPriceWithDiscount(): number;
}
//# sourceMappingURL=Product.d.ts.map