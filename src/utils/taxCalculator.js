"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateTax = calculateTax;
const standardTaxRate = 4.75;
const groceryTaxRate = 3;
function calculateTax(price, category) {
    var rate = category === "groceries" ? groceryTaxRate : standardTaxRate;
    return (price * rate) / 100;
}
//# sourceMappingURL=taxCalculator.js.map