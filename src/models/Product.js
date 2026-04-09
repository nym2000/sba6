"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const discountCalculator_1 = require("../utils/discountCalculator");
class Product {
    id;
    title;
    description;
    category;
    price;
    discountPercentage;
    rating;
    stock;
    brand;
    constructor(data) {
        this.id = data.id;
        this.title = data.title;
        this.description = data.description;
        this.category = data.category;
        this.price = data.price;
        this.discountPercentage = data.discountPercentage;
        this.rating = data.rating;
        this.stock = data.stock;
        this.brand = data.brand;
    }
    displayDetails() {
        console.log(`Product #${this.id}`);
        console.log(`Title: ${this.title}`);
        console.log(`Brand: ${this.brand}`);
        console.log(`Category: ${this.category}`);
        console.log(`Price: $${this.price.toFixed(2)}`);
        console.log(`Discount: ${this.discountPercentage}% (-$${(0, discountCalculator_1.calculateDiscount)(this.price, this.discountPercentage).toFixed(2)})`);
        console.log(`Rating: ${this.rating}`);
        console.log(`Stock: ${this.stock}`);
    }
    getPriceWithDiscount() {
        return this.price - (0, discountCalculator_1.calculateDiscount)(this.price, this.discountPercentage);
    }
}
exports.Product = Product;
//# sourceMappingURL=Product.js.map