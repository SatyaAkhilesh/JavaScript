//array = a variable like structure that can hold more than one value



//fruits.push("orange") is removed to add an item to the end of the array
//fruits.pop(); //removes the last item from the array
//fruits.shift(); //removes the first item from the array
//fruits.unshift("strawberry"); //adds an item to the beginning of the array

//Spread Operator
//array or String to be expanded
// into seperate elements
//unpacks the elements of an array or string
//let numbers =[1,2,3,4,5];
//let maxinum = Math.max(...numbers);
//console.log(maxinum);


function generatePassword(length, includelowecase, includeuppercase, includenumbers, includesymbols) {
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';
    let allowedChars = '';
    let password = '';

    allowedChars += includelowecase ? lowercaseChars : '';
    allowedChars += includeuppercase ? uppercaseChars : '';
    allowedChars += includenumbers ? numberChars : '';
    allowedChars += includesymbols ? symbolChars : '';

   if(length <= 0){
    return '(password length must be greater than 0)';
   }
   if(allowedChars.length === 0){
    return '(at least one character type must be selected)';
   }
   for(let i = 0; i <length; i++){
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex];
   }
return password;å
}
const passlength = 1000
const includelowecase = false
const includeuppercase = true;
const includesymbols = true;
const includenumbers = true;

const password = generatePassword(passlength, includelowecase, includeuppercase, includenumbers, includesymbols);
console.log("Generated Password: " + password);