console.log("TypeScript Practice Started");

// 1. Variables and data types
let studentName: string = "Roshini";
let age: number = 23;
let isLearning: boolean = true;

console.log(studentName);
console.log(age);
console.log(isLearning);

// 2. let, const, var
let city: string = "Chennai";
city = "Bangalore";

const country: string = "India";

var course: string = "Automation Testing";

console.log(city);
console.log(country);
console.log(course);

// 3. Function
function greetUser(name: string): void {
  console.log("Hello " + name);
}

greetUser("Roshini");

// 4. Function with return value
function addNumbers(a: number, b: number): number {
  return a + b;
}

let total = addNumbers(10, 20);
console.log("Total:", total);

// 5. Optional parameter
function employeeDetails(name: string, role?: string): void {
  console.log("Name:", name);

  if (role) {
    console.log("Role:", role);
  }
}

employeeDetails("Roshini", "QA Tester");
employeeDetails("John");

// 6. Default parameter
function loginUser(username: string, role: string = "Tester"): void {
  console.log("Username:", username);
  console.log("Role:", role);
}

loginUser("Roshini");
loginUser("John", "Admin");

// 7. Arrow function
const multiply = (a: number, b: number): number => {
  return a * b;
};

console.log("Multiplication:", multiply(5, 4));

// 8. Arrays
let fruits: string[] = ["Apple", "Mango", "Orange"];

console.log(fruits);

fruits.push("Banana");
console.log("Updated Array:", fruits);

fruits.pop();
console.log("After Removing:", fruits);

console.log("First Fruit:", fruits[0]);
console.log("Array Length:", fruits.length);
console.log("Includes Mango:", fruits.includes("Mango"));

// 9. forEach
fruits.forEach(function (fruit) {
  console.log("Fruit:", fruit);
});

// 10. map
let numbers: number[] = [10, 20, 30, 40];

let doubledNumbers = numbers.map(function (num) {
  return num * 2;
});

console.log("Doubled Numbers:", doubledNumbers);

// 11. filter
let marks: number[] = [35, 60, 80, 25, 90];

let passedMarks = marks.filter(function (mark) {
  return mark >= 40;
});

console.log("Passed Marks:", passedMarks);

// 12. reduce
let prices: number[] = [100, 200, 300];

let totalPrice = prices.reduce(function (sum, price) {
  return sum + price;
}, 0);

console.log("Total Price:", totalPrice);

// 13. Object
let student = {
  name: "Roshini",
  age: 23,
  course: "TypeScript"
};

console.log(student.name);
console.log(student.age);

student.course = "Playwright";
console.log(student);

// 14. Object with type annotation
let employee: {
  name: string;
  age: number;
  department: string;
} = {
  name: "John",
  age: 25,
  department: "Testing"
};

console.log(employee);

// 15. Interface
interface User {
  username: string;
  password: string;
  email: string;
}

let user: User = {
  username: "admin",
  password: "Admin123",
  email: "admin@gmail.com"
};

console.log(user.username);
console.log(user.email);

// 16. Optional property in interface
interface Product {
  name: string;
  price: number;
  category?: string;
}

let product: Product = {
  name: "Laptop",
  price: 50000
};

console.log(product);

// 17. Type alias
type EmployeeRole = "Admin" | "Tester" | "Developer";

let role: EmployeeRole = "Tester";
console.log("Employee Role:", role);

// 18. Union types
let testResult: string | number;

testResult = "Passed";
console.log(testResult);

testResult = 200;
console.log(testResult);

// 19. Synchronous code
console.log("Step 1");
console.log("Step 2");
console.log("Step 3");

// 20. setTimeout (asynchronous)
console.log("Test Started");

setTimeout(function () {
  console.log("Waiting Completed");
}, 2000);

console.log("Test Finished");

// 21. Promise
let loginPromise = new Promise<string>((resolve, reject) => {
  let loginStatus = true;

  if (loginStatus) {
    resolve("Login Successful");
  } else {
    reject(new Error("Login Failed"));
  }
});

loginPromise
  .then(function (message) {
    console.log(message);
  })
  .catch(function (error) {
    console.log(error.message);
  })
  .finally(function () {
    console.log("Login Process Completed");
  });

// 22. Async and await
function checkLogin(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(function () {
      resolve("User Logged In Successfully");
    }, 2000);
  });
}

async function executeLogin(): Promise<void> {
  let result = await checkLogin();
  console.log(result);
}

executeLogin();

// 23. Try and catch
function divideNumbers(a: number, b: number): number {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

try {
  let result = divideNumbers(10, 2);
  console.log("Division Result:", result);
} catch (error) {
  console.log("Error:", error);
}

// 24. Async with try/catch
async function testLogin(): Promise<void> {
  try {
    let result = await checkLogin();
    console.log(result);
  } catch (error) {
    console.log("Something went wrong:", error);
  }
}

testLogin();