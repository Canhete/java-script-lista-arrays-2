let students = [];

let numbers = ["1", "2", "3", "4", "5"];

students.splice(1, 0, "Alice");

students.unshift("Bob");

students.push("Charlie");

students.splice(1, 0, "David");

students.pop();

students.shift();

students.splice(1, 1);

console.log(students);
console.log(numbers);