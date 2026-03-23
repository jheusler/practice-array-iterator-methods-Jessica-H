// Task 1: Using forEach()

let cities = ["Chicago", "St. Louis", "Nashville", "Denver", "Seattle"];

cities.forEach(city => {
   console.log(city.toUpperCase());
});

// Expected output:
// CHICAGO
// ST. LOUIS
// NASHVILLE
// DENVER
// SEATTLE


// Task 2: Transforming with map()

let numbers = [1, 2, 3, 4, 5];

let squares = numbers.map(num => num * num);

console.log(squares);

// Expected output:
// [ 1, 4, 9, 16, 25 ]


// Task 3: Filtering with filter()

let scores = [85, 42, 90, 75, 30, 100];

let highScores = scores.filter(score => score >= 80);

console.log(highScores);

// Expected output:
// [ 85, 90, 100 ]


// Task 4: Finding with find() and findIndex()

let favoriteFood = ["pizza", "tacos", "pasta", "soup", "salad", "burger"];

let firstFood = favoriteFood.find(food => food.length > 4);
let firstFoodIndex = favoriteFood.findIndex(food => food.length > 4);

console.log(firstFood);
console.log(firstFoodIndex);

// Expected output:
// pizza
// 0


// Task 5: Checking conditions with some() and every()

let temperatures = [72, 88, 91, 76, 68];

let aboveNinety = temperatures.some(temp => temp > 90);
let aboveFifty = temperatures.every(temp => temp > 50);

let results = [aboveNinety, aboveFifty];

console.log(results);

// Expected output:
// [ true, true ]


// Task 6: Reducing with reduce()

let totalBudget = 100;

let prices = [20, 15, 25, 30];

let remainingBudget = prices.reduce((budget, price) => budget - price, totalBudget);

console.log(remainingBudget);

// Expected output:
// 10