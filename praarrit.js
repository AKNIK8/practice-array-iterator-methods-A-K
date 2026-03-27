// TASK ONE
let favCities = ["St. Louis", "Chicago", "New York", "Los Angeles", "Miami"];
favCities.forEach(city => {
    console.log(city.toUpperCase());
});
// Output:
// ST. LOUIS
// CHICAGO
// NEW YORK
// LOS ANGELES
// MIAMI

// TASK TWO
let numbers = [1, 2, 3, 4, 5];
let squared = numbers.map(num => num * num);
console.log(squared)
// Output:
//[ 1, 4, 9, 16, 25 ]

// TASK THREE
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(num => num >= 80);
console.log(highScores)
// Output:
// [ 85, 90, 100 ]

// TASK FOUR
let favoriteFood = ["Sandwich", "Chips", "Crackers", "Salsa", "Guac", "Tacos"];
let firstFood = favoriteFood.find(food => food.length > 4);
console.log(firstFood);
let indexOfSand = favoriteFood.findIndex(ind => ind = "Sandwich");
console.log(indexOfSand)
// Output
// Sandwich
// 0

// TASK FIVE
let temperatures = [57, 55, 68, 80, 81];
let highTemp = temperatures.some(temp => temp > 90);
let overFifty = temperatures.every(tem => tem > 50)
console.log([highTemp, overFifty])
// Output:
// [ false, true ]

// TASK SIX
let prices = [4.00, 16.00, 50.00, 8.00];
let budget = prices.reduce((total, price) => total - price, 20.00);
console.log(budget)
// Output:
//-58