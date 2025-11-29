
//console.log(`Hello`);
//console.log(`I like pizza`);
//window.alert(`This is an Alert`);

// This is a Comment 
 // calling element
//document.getElementById("myid").textContent = `Hello`;
//document.getElementById("MyP").textContent=`I like Pizza`;

// variables
// variable = A container that stores a value. Behaves as if it were the value it contains
//let age = 25;

//let firstname = "Satya";
//console.log(typeof firstname);
//console.log(`My name is ${firstname}`);
//console.log(typeof age);
//console.log(`you are ${age} years old`);
//console.log(age);

//let online = true;
//console.log(`Bro id online${online}`);

// Data Types
// 1. String - sequence of characters, text enclosed in quotes
// 2. Number - numeric data type, integers and floating point numbers
// 3. Boolean - logical data type, can have only two values: true or false

//let fullname = "Satya"; // String
//let age = 25; // Number
//let student = true; // Boolean

//console.log(typeof fullname);
//console.log(typeof age);
//console.log(typeof student);

// Output the values to HTML elements   
//let fullname = "Satya";
//let age = 25;
//let student = true;

//document.getElementById("p1").textContent = `my name is ${fullname}`;
//document.getElementById("p2").textContent = `my age is ${age}`;

//document.getElementById("p3").textContent = `I am a student: ${student}`;

//arithmetic operators
// + , - , * , / , % , ++ , -- = operands(values) and operators(symbols)
//example 11 = x + 5;

let students = 30;
/*console.log(students);
students = students + 1;
students++;
students--;
students = students - 1;
students= students * 2;
students = students / 2;
students = students % 7;    
console.log(students);
*/
/* students += 5; // students = students + 5
students -= 3; // students = students - 3
students *= 2; // students = students * 2
students /= 4; // students = students / 4
students %= 6; // students = students % 6
*/
// operator precedence
/*students = 5 + 3 * 2; // multiplication first then addition
console.log(students);
students = (5 + 3) * 2; // parentheses first then multiplication
console.log(students);      
*/


//How to get user input
//1Easy way - prompt function

//let user= window.prompt("Enter your name:");
//console.log(`Hello ${user}`);

//2Hard way - HTML form elements and event listeners (will cover later)
/* let username;
document.getElementById("mybutton").onclick = function() {

    username = document.getElementById("my text").value;
    document.getElementById("myh1").textContent = `Welcome to my website, ${username}`;

}*/

/*let age = window.prompt("How old are you");
age = Number(age);
age += 1;
console.log(age, typeof age);*/

//const = a variable that cannot be changed

/*let pi = 3.14159;
let radius;
let circumference;

radius = window.prompt("Enter the radius of the circle:");
radius = Number(radius);
circumference = 2 * pi * radius;
console.log(`The circumference is ${circumference}`);
*/

/*const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");
const increase = document.getElementById("increase");
const CountLabel = document.getElementById("CountLabel");

let count = 0;

increase.onclick = function() {
    count++;
    CountLabel.textContent = count;
}
decrease.onclick = function() {
    count--;
    CountLabel.textContent = count;
}

reset.onclick = function() {
    count = 0;
    CountLabel.textContent = count;
}*/

/*const min = 50
const max = 500;
let randomNum = Math.floor(Math.random() *(max - min)) + min;
console.log(randomNum);*/

//let age = 4;
//if(age >= 35){
   // console.log("You are eligible for the senior citizen discount");    
//}else{
    //console.log("You are not eligible for the senior citizen discount");    
//
/*const mycheckbox = document.getElementById("mycheckbox");
const visa = document.getElementById("visa");
const mastercard = document.getElementById("mastercard");
const paypal = document.getElementById("paypal");
const subresult = document.getElementById("subresult");
const paymentresult  = document.getElementById("paymentresult");

submit.onclick = function() {
    if(mycheckbox.checked){
        subresult.textContent = "You must agree to the terms and conditions";
       
    }else{
        subresult.textContent = "Form submitted successfully";
    }
}*/

//ternary operator = a shorthand for an if...else statement
//condition ? true statement : false statement

/*let age = 21;
let message = age >= 18? "Your are an adult":"You are a minor";    
console.log(message);*/

//let time = 16;
//let greeting = time < 12? "Goodmorning": "Goodafternoon";
//console.log(greeting);

//Switch = can be an efficient alternative to using many "else if" statements
/* let day = "pizza";
 switch(day){
    case 1: 
    console.log("Monday");
    break;
    case 2:
    console.log("Tuesday");
    break;
    case 3:
    console.log("Wednesday");
    break;                      
    case 4:
    console.log("Thursday");
    break;  
    case 5:
    console.log("Friday");
    break;  
    case 6:
    console.log("Saturday");
    break;  
    case 7:
    console.log("Sunday");
    break;  
    default:
        console.log(`${day} is not a day`);
 }
 // break = used to terminate the switch statement once a case has been executed

 let testscore = 92;
let lettergrade;

switch(true){
    case testscore >= 90:
        lettergrade = "A";
        break;
    case testscore >= 80:
        lettergrade = "B";
        break;
    case testscore >= 70:
        lettergrade = "C";
        break;
    case testscore >= 60:
        lettergrade = "D";
        break;
    default:
        lettergrade = "F";  



}
console.log(`Your grade is ${lettergrade}`);*/


//String methods = allow yiu to manipulate strings with text Strings

//String Slicing 
/*const fullname = "Bro code";

let firstName = fullname.slice(0, 4);
console.log(firstName);*/

/*const email = "spongebob@gmail.com";

let username = email.slice(0, email.indexOf("@"));

let extension = email.slice(email.indexOf("@") + 1);

console.log(`Username: ${username}`);
console.log(`Extension: ${extension}`);*/

//Method Chainning = calling multiple methods on the same line

/*let username = window.prompt("Enter your username:");

username = username.trim();
let letter = username.charAt(0)
letter = letter.toUpperCase();

let extrachars = username.slice(1);
extrachars = extrachars.toLowerCase();

username = letter + extrachars;
console.log(username);*/
//let username = window.prompt("Enter your username:");
//username = username.trim().charAt(0).toUpperCase() + username.slice(1).toLowerCase();
//console.log(username);

// logical operators = used to combine conditional statements
// and (&&) = both conditions must be true
// or (||) = at least one condition must be true
// not (!) = reverses the truth value

//Strict equality 
//= assignmemnt operator(compare if values are equal);
//== comparison operator (compares values only);
//===strict equality operator (compares values and data types);
// != inequality operator (compares values only);
// !== strict inequality operator (compares values and data types);

//while loop = repeat some code while a condition is true

// for loop = repeat some code
//function = A section of resusable code
// Declare code once, use it whenever you want
//call the function to execute the code
//VARIBLE SCOPE =  where a variable is recognized abd accesible(local vs global)

const textbox = document.getElementById("textbox");
const button = document.getElementById("button");
const result = document.getElementById("result");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");

function convert(){
    if(toFahrenheit.checked){
        temp = Number(textbox.value);
        temp = (temp * 9/5) + 32;
        result.textContent = temp + " °F";
    }else if(toCelsius.checked){
         temp = Number(textbox.value);
         temp = (temp - 32) * 5/9;
         result.textContent = temp + " °C";
    }else{
        
        result.textContent = "Please select a conversion type";
    }
}