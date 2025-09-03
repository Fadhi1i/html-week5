// =============================
// Part 1: Variables & Conditionals
// =============================
let userName = "Fadhili";
let userAge = 20;

if (userAge >= 18) {
  console.log(userName + " is an adult.");
} else {
  console.log(userName + " is a minor.");
}

// =============================
// Part 2: Custom Functions
// =============================
function greetUser(name) {
  alert("Hello, " + name + "! Welcome to the project.");
}

function multiplyNumbers(a, b) {
  return a * b;
}
console.log("Multiplication Example: 5 * 3 = " + multiplyNumbers(5, 3));

// =============================
// Part 3: Loops
// =============================

// For loop
for (let i = 1; i <= 5; i++) {
  console.log("For loop count: " + i);
}

// While loop
let count = 0;
while (count < 3) {
  console.log("While loop iteration: " + count);
  count++;
}

// =============================
// Part 4: DOM Interactions
// =============================

// 1. Change text content when page loads
document.getElementById("intro").textContent =
  "This paragraph was changed using JavaScript!";

// 2. Add event listener to a button
document.getElementById("greetBtn").addEventListener("click", function () {
  greetUser(userName);
});

// 3. Add list items dynamically
document.getElementById("listBtn").addEventListener("click", function () {
  let list = document.getElementById("itemList");
  list.innerHTML = ""; // Clear list first
  let items = ["HTML", "CSS", "JavaScript"];
  items.forEach(function (item) {
    let li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
});
