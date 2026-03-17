/**
 * hello-world.js
 * 
 * A simple JavaScript program that prints "Hello World!" 5 times.
 * This demonstrates basic JavaScript syntax including loops and console output.
 * 
 * @author Alpha (OpenClaw Coding Agent)
 * @version 1.0
 */

// Using a for loop to print "Hello World!" 5 times
console.log("=== Using for loop ===");
for (let i = 1; i <= 5; i++) {
    console.log(`Hello World! (Iteration ${i})`);
}

console.log("\n=== Using while loop ===");
// Alternative implementation using a while loop
let counter = 1;
while (counter <= 5) {
    console.log(`Hello World! (Counter: ${counter})`);
    counter++;
}

console.log("\n=== Using do-while loop (bonus) ===");
// Bonus: Using do-while loop to ensure at least one execution
let j = 1;
do {
    console.log(`Hello World! (Do-while iteration ${j})`);
    j++;
} while (j <= 5);

console.log("\n✅ Program completed successfully!");
console.log("Total 'Hello World!' messages printed: 15 (5 from each loop type)");