alert("Welcome to my first vscode page!");
let userName = prompt("Please enter your name:");
let currentHour = new Date().getHours();
let greeting;

if (currentHour < 12) {
    greeting = "Good morning";
} else if (currentHour < 18) {
    greeting = "Good afternoon";
} else {
    greeting = "Good evening";
}

console.log(greeting + ", " + userName + "!");

let birthYear = prompt("What year were you born?");
let age = 2026 - birthYear;
let daysLived = age * 365;
console.log("You have lived for approximately " + daysLived + " days!");

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a child.");

}
