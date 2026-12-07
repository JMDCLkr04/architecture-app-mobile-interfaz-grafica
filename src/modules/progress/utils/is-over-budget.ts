// El backend permite superar lo presupuestado; el cliente solo avisa.
export function isOverBudget(quantity: number, remainingQuantity: number): boolean {
  return quantity > remainingQuantity;
}
