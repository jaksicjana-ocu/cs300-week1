// Traditional function
function greet(name) {
  return "Hello, " + name;
}

// Arrow function — same result, shorter syntax
const greetArrow = (name) => `Hello, ${name}`;

// Single parameter: parentheses optional
const double = n => n * 2;

// No parameters: empty parentheses required
const sayHi = () => "Hi!";

console.log(greet("Alex"));        // Hello, Alex
console.log(greetArrow("Alex"));   // Hello, Alex
console.log(double(5));            // 10
console.log(sayHi());              // Hi!  


// Object destructuring
const user = { name: "Jordan", age: 22, role: "admin" };
const { name, role } = user;
console.log(name, role);  // Jordan admin

// Rename while destructuring
const { name: userName, age: userAge } = user;
console.log(userName, userAge);  // Jordan 22

// Array destructuring
const colors = ["red", "green", "blue"];
const [first, , third] = colors;   // skip second element
console.log(first, third);  // red blue

// Default values
const { country = "USA" } = user;
console.log(country);  // USA  (property didn't exist on user)

// Spread: copy and merge arrays
const fruits = ["apple", "banana"];
const more = ["cherry", ...fruits, "date"];
console.log(more);  // [ 'cherry', 'apple', 'banana', 'date' ]

// Spread: copy and merge objects
const defaults = { theme: "light", language: "en" };
const userPrefs = { language: "fr", fontSize: 14 };
const config = { ...defaults, ...userPrefs };
console.log(config);  // { theme: 'light', language: 'fr', fontSize: 14 }

// Rest: collect remaining arguments
const sum = (first, second, ...rest) => {
  const restTotal = rest.reduce((acc, n) => acc + n, 0);
  return first + second + restTotal;
};
console.log(sum(1, 2, 3, 4, 5));  // 15
