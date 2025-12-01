//Callback = a fuction passed as an argument to another function

   // used  to handle asynchronous operations
   // Reading files

/*sum(displayResult, 5, 10);
   function sum(Callback, x, y){
    let result = x + y;
    Callback(result);
}function displayResult(result){

    console.log("The sum is: " + result);
}


//Higher Order Function = a function that takes another function as an argument or returns a function as a result       
function displayPage(result){
    document.getElementById("myh1").textContent = `Welcome to my website, ${result}`;
}*/

//foreach method = executes a provided function once for each array element
/*let fruits = ["apple", "banana", "grape", "mango"];
fruits.forEach(function(fruit){
    console.log(fruit);
});*/

//map method = creates a new array populated with the results of calling a provided function on every element in the calling array

const numbers = [1, 2, 3, 4, 5];

const square = numbers.map(square);
function square(element){
    returnnMath.pow(element, 2);
}
//Function expression = a way to define function as values or variables

//Arrow funcions = a concise way to write function expressions
 // good for a simple function that you use only once (parameters) => somecode

 const hello =  (name, age) =>
 console.log(`${name}, age ${age} says hello!`);

    hello("John");

setTimeout(() => console.log("Hello"), 3000);

const nunbers = [1, 2, 3, 4, 5];
const squares = numbers.map((element) => Math.pow(element, 5));
console.log(squares);

//Object = A collection of related properties  and/ or methods
// can reort real world objects (people, prodcut, places)
//object ={key:value,function()}

const person ={
    firstname: "Sponge",
    lastname:"Sam",
    age:55,
    isOld:true,

}
console.log(person.firstname);
console.log(person.lastname);
console.log(person.age);
console.log(person.isOld);

//this = refernce to the object where this is used (the object depends on the immediate context)
//person.name = this.name 
//constructors = special method for the defining for defining properties and methods of objects
//classes =(ES6 features)
// static = keyword used to define a method that belongs to the class itself rather than to instances of the class

class Math{
    static PI = 3.14;

    static getDiameter(radius){
        return 2 * radius;
    }
    static getCircumerence(radius){
        return 2 * this.PI * radius;
    }
}
console.log(Math.PI);
console.log(Math.getDiameter(5));
console.log(Math.getCircumerence(5));

class User{
    static count = 0;

    constructor(username){
        this.username = username;
        User.count++;
    }
}
const user1 = new User("SpongeSam");
const user2 = new User("Patrick");

//inheritance = allows a new class to inherit

// from an existing class(parent -> child) helps with code resusability

class Animal{

}

//super = a keyword is used in classes to call the constructor or access the properties and 
//methods of a parent(superclass)
class Rectrangle{
    constructor(width, height){
        this.width = width;
        this.height = height;
    }
}
//destructuring  = extract values from arrays and objects, then assign them to variables in a convenient way
//[] = to perform array destucturing
// {} = to perform object destructuring
//Example 3 
//Assign Array elements to variables
//Swap two variables
//Swap two elemenyd in an array
//Assign Array elements tp variables
//Extract values from objects
//Destructyre In function Parameters


//nested Objects = Objects inside of other objects
//Allows you to represent more complex data Structures
//child object is enclosed object

Class Person{
    construtor(name, age, ..,address){
        this.name = name;
        this.age = age;
        this.address = new Address()
    }
}

class Address{
    constructor(Street,, city, country{
        this.Street = Street;
        this.city = city;
        this.country = country;
    }
}
