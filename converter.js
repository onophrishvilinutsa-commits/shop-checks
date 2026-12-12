const price = 45;
const budget = 50;
const priceText = '45';

console.log(`ბიუჯეტი საკმარისია: ${budget >= price}`);
console.log(`ფასი 50-ზე მეტია: ${price > 50}`);
console.log(`=== ტექსტთან: ${price === priceText}`);
console.log(`=== Number()-ით: ${price === Number(priceText)}`);