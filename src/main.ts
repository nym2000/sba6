import { Product } from "./models/Product";
import { fetchProducts, fetchProductById } from "./services/apiService";
import { calculateTax } from "./utils/taxCalculator";
import { handleError } from "./utils/errorHandler";

async function main(): Promise<void> {
    console.log("=== E-Commerce Product Management System ===\n");
    try {
        var productDataList = await fetchProducts(5);

        for (var i = 0; i < productDataList.length; i++) {
            var productData = productDataList[i];

            if (!productData) {
                console.log(`Skipping undefined entry at index ${i}`);
                continue;
            }

            var product = new Product(productData);
            product.displayDetails();

            var discountedPrice = product.getPriceWithDiscount();
            var taxAmount = calculateTax(discountedPrice, product.category);
            var finalPrice = discountedPrice + taxAmount;

            console.log(`Discounted Price: $${discountedPrice.toFixed(2)}`);
            console.log(`Tax Amount: $${taxAmount.toFixed(2)}`);
            console.log(`Final Price: $${finalPrice.toFixed(2)}`);
            console.log();
        }
    } catch (error) {
        handleError(error);
    }

    try {
        var singleProductData = await fetchProductById(1);
        var singleProduct = new Product(singleProductData);
        singleProduct.displayDetails();

        var singleDiscounted = singleProduct.getPriceWithDiscount();
        var singleTax = calculateTax(singleDiscounted, singleProduct.category);
        console.log(`Discounted Price: $${singleDiscounted.toFixed(2)}`);
        console.log(`Tax Amount: $${singleTax.toFixed(2)}`);
        console.log(`Final Price: $${(singleDiscounted + singleTax).toFixed(2)}`);
        console.log();
    } catch (error) {
        handleError(error);
    }

    try {
        var badProductData = await fetchProductById(9999);
        var badProduct = new Product(badProductData);
        badProduct.displayDetails();
    } catch (error) {
        handleError(error);
    }
}

main();