let cart = [
  { name: "shoes", price: 2500, qunatity: 1 },
  { name: "shirt", price: 1400, qunatity: 2 },
  { name: "switer", price: 1000, qunatity: 3 },
  { name: "coat", price: 1500, qunatity: 1 },
];

function calculateCart(cartItem) {
  return cartItem.reduce(
    (total, item) => total + item.price * item.qunatity,
    0,
  );
}

console.log(calculateCart(cart));

let product = [
  { name: "moter", price: 5000, qunatity: 2 },
  { name: "skoter", price: 15000, qunatity: 1 },
  { name: "bus", price: 35000, qunatity: 1 },
];

function totalProduct(producItem) {
  return producItem.reduce(
    (totals, items) => totals + items.price * items.qunatity,
    0,
  );
}

console.log(totalProduct(product));
