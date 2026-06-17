const globalVar = "I am a Global Variable";

console.log("=== Global Scope ===");
console.log(globalVar); 

function checkScope() {
  const functionVar = "I am a Function Variable";
  
  console.log("\n=== Inside Function ===");
  console.log(globalVar);
  console.log(functionVar);
  
  if (true) {
    const blockVar = "I am a Block Variable";
    var noBlockVar = "I am a 'var' Variable inside a block (Function Scoped)";
    
    console.log("\n=== Inside Block ===");
    console.log(globalVar);
    console.log(functionVar);
    console.log(blockVar);
  }
  
  console.log("\n=== Outside Block, Inside Function ===");
  console.log(noBlockVar);
  
  try {
    console.log(blockVar);
  } catch (e) {
    console.log("Error accessing Block Variable:", e.message);
  }
}

checkScope();

console.log("\n=== Outside Function ===");
console.log(globalVar);

try {
  console.log(functionVar);
} catch (e) {
  console.log("Error accessing Function Variable:", e.message);
}

try {
  console.log(noBlockVar);
} catch (e) {
  console.log("Error accessing 'var' from block:", e.message);
}
