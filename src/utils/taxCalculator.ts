const standardTaxRate = 4.75;
const groceryTaxRate = 3;

export function calculateTax(price: number, category: string): number {
  var rate = category === "groceries" ? groceryTaxRate : standardTaxRate;
  return (price * rate) / 100;
}