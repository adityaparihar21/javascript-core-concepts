// Program 1 — Hoisting Practice

console.log("=== var hoisting ===");
// Expected output: undefined
// Explanation: 'var' declarations are hoisted to the top of their scope and initialized with 'undefined'.
console.log("Before declaration:", myVar); 
var myVar = "Hello var!";
console.log("After declaration:", myVar);


console.log("\n=== let hoisting ===");
// Expected output: ReferenceError: Cannot access 'myLet' before initialization
// Explanation: 'let' is hoisted but remains uninitialized in the Temporal Dead Zone (TDZ) until the declaration is reached.
try {
  console.log("Before declaration:", myLet);
} catch (error) {
  console.log("Error:", error.message);
}
let myLet = "Hello let!";
console.log("After declaration:", myLet);


console.log("\n=== const hoisting ===");
// Expected output: ReferenceError: Cannot access 'myConst' before initialization
// Explanation: 'const' is also hoisted but stays in the TDZ like 'let'.
try {
  console.log("Before declaration:", myConst);
} catch (error) {
  console.log("Error:", error.message);
}
const myConst = "Hello const!";
console.log("After declaration:", myConst);


console.log("\n=== Function declaration hoisting ===");
// Expected output: "I am a hoisted function!"
// Explanation: Function declarations are completely hoisted (both the name and the body).
hoistedFunction();

function hoistedFunction() {
  console.log("I am a hoisted function!");
}
