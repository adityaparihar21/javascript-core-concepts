// Program 2 — Scope Checker

// 1. Global Scope
// Variables declared outside any function or block have Global Scope.
// They can be accessed from anywhere in the file.
const globalVar = "I am a Global Variable";

console.log("=== Global Scope ===");
console.log(globalVar); 

function checkScope() {
  // 2. Function Scope
  // Variables declared within a function have Function Scope.
  // They cannot be accessed outside the function.
  const functionVar = "I am a Function Variable";
  
  console.log("\n=== Inside Function ===");
  console.log(globalVar); // Accessible because it's global
  console.log(functionVar); // Accessible because it's in the same function
  
  if (true) {
    // 3. Block Scope
    // Variables declared with 'let' or 'const' inside a block {} have Block Scope.
    // They cannot be accessed outside that block.
    // Note: 'var' ignores block scope and becomes function-scoped or globally-scoped.
    const blockVar = "I am a Block Variable";
    var noBlockVar = "I am a 'var' Variable inside a block (Function Scoped)";
    
    console.log("\n=== Inside Block ===");
    console.log(globalVar);   // Accessible
    console.log(functionVar); // Accessible
    console.log(blockVar);    // Accessible
  }
  
  console.log("\n=== Outside Block, Inside Function ===");
  console.log(noBlockVar); // Accessible, because 'var' has function scope, not block scope
  
  try {
    console.log(blockVar);
  } catch (e) {
    console.log("Error accessing Block Variable:", e.message); // ReferenceError
  }
}

checkScope();

console.log("\n=== Outside Function ===");
console.log(globalVar); // Accessible

try {
  console.log(functionVar);
} catch (e) {
  console.log("Error accessing Function Variable:", e.message); // ReferenceError
}

try {
  console.log(noBlockVar);
} catch (e) {
  console.log("Error accessing 'var' from block:", e.message); // ReferenceError, because it was inside the function
}
