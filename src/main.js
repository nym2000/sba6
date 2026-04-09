"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("./models/Product");
const apiService_1 = require("./services/apiService");
const taxCalculator_1 = require("./utils/taxCalculator");
const errorHandler_1 = require("./utils/errorHandler");
async function main() {
    console.log("=== E-Commerce Product Management System ===\n");
    try {
        var productDataList = await (0, apiService_1.fetchProducts)(5);
        for (var i = 0; i < productDataList.length; i++) {
            var productData = productDataList[i];
            if (!productData) {
                console.log(`Skipping undefined entry at index ${i}`);
                continue;
            }
            var product = new Product_1.Product(productData);
            product.displayDetails();
            var discountedPrice = product.getPriceWithDiscount();
            var taxAmount = (0, taxCalculator_1.calculateTax)(discountedPrice, product.category);
            var finalPrice = discountedPrice + taxAmount;
            console.log(`Discounted Price: $${discountedPrice.toFixed(2)}`);
            console.log(`Tax Amount: $${taxAmount.toFixed(2)}`);
            console.log(`Final Price: $${finalPrice.toFixed(2)}`);
            console.log();
        }
    }
    catch (error) {
        (0, errorHandler_1.handleError)(error);
    }
    try {
        var singleProductData = await (0, apiService_1.fetchProductById)(1);
        var singleProduct = new Product_1.Product(singleProductData);
        singleProduct.displayDetails();
        var singleDiscounted = singleProduct.getPriceWithDiscount();
        var singleTax = (0, taxCalculator_1.calculateTax)(singleDiscounted, singleProduct.category);
        console.log(`Discounted Price: $${singleDiscounted.toFixed(2)}`);
        console.log(`Tax Amount: $${singleTax.toFixed(2)}`);
        console.log(`Final Price: $${(singleDiscounted + singleTax).toFixed(2)}`);
        console.log();
    }
    catch (error) {
        (0, errorHandler_1.handleError)(error);
    }
    try {
        var badProductData = await (0, apiService_1.fetchProductById)(9999);
        var badProduct = new Product_1.Product(badProductData);
        badProduct.displayDetails();
    }
    catch (error) {
        (0, errorHandler_1.handleError)(error);
    }
}
main();
//# sourceMappingURL=main.js.map