console.log("=== var hoisting ===");
console.log("Before declaration:", myVar); 
var myVar = "Hello var!";
console.log("After declaration:", myVar);

console.log("\n=== let hoisting ===");
try {
  console.log("Before declaration:", myLet);
} catch (error) {
  console.log("Error:", error.message);
}
let myLet = "Hello let!";
console.log("After declaration:", myLet);

console.log("\n=== const hoisting ===");
try {
  console.log("Before declaration:", myConst);
} catch (error) {
  console.log("Error:", error.message);
}
const myConst = "Hello const!";
console.log("After declaration:", myConst);

console.log("\n=== Function declaration hoisting ===");
hoistedFunction();

function hoistedFunction() {
  console.log("I am a hoisted function!");
}
