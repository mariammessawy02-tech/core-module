//1. Convert the string "123" to a number and add 7. (0.5 Grade)
// Output Example: 130
let string = "123";
let num = Number(string);
console.log(num + 7);


//2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
//• Input Example: 0
 //Output Example: "Invalid"
 let num_1 = 0;
if (num_1 == false) {
    console.log("invalid");
}

//3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
//• Output Example:1, 3, 5, 7, 9
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}


//4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
//• Input Example: [1, 2, 3, 4, 5]
 //Output Example: [2,4]
 let my_arr = [1, 2, 3, 4, 5];

let result = my_arr.filter(num => num % 2 === 0);

console.log(result);



//5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
//• Input Example: [1, 2, 3], [4, 5, 6]
//• Output Example: [1, 2, 3, 4, 5, 6]
let arr_1 = [1, 2, 3];
let arr_2 = [4, 5, 6];

let result_1 = [...arr_1, ...arr_2];

console.log(result_1);



//6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday). (0.5 Grade)
//• Input Example: 2
//• Output Example: “Monday”
function Day_ofweek(num) {
    switch (num) {
        case 1:
            return "Sunday";
        case 2:
            return "Monday";
        case 3:
            return "Tuesday";
        case 4:
            return "Wednesday";
        case 5:
            return "Thursday";
        case 6:
            return "Friday";
        case 7:
            return "Saturday";
        default:
            return "Invalid day";
    }
}

console.log(Day_ofweek(2));





//7. Create an array of strings and return their lengths using map method (0.5 Grade)
//• Input: ["a", "ab", "abc"]
//• Output Example: [1, 2, 3]
let arr = ["mariam", "mohamed", "omar"];

let result_2= arr.map(str => str.length);

console.log(result_2);


////8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
//• Input Example: 15
//• Output Example: “Divisible by both”
function check(num) {
    {
        if (num % 3 === 0 && num % 5 === 0) {
            return "Divisible by both";
        }
    }
}

console.log(check(15));



//9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
//• Input Example: 5
//• Output Example: 25
const square_num = num => num * num;

console.log(square_num(5));

//10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
//• Input Example: const person = {name: 'John', age: 25}
//• Output Example: 'John is 25 years old'
const person = {
    name: "John",
    age: 25
};

function getInfo({ name, age }) {
    {
        return `${name} is ${age} years old`;
    }
}

console.log(getInfo(person));



//11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
//• Input Example: 1, 2, 3, 4, 5
//• Output Example: 15
function sum(...numbers) {
    let result = 0;

    for (let num of numbers) {
        result += num;
    }

    return result;
}

console.log(sum(1, 2, 3, 4, 5));



///12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
//• Output Example: “Success”
function getPromise() {
    let myPromise = new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Success");
        }, 3000);
    });

    return myPromise;
}

getPromise().then(function(result) {
    console.log(result);
});


//13. Write a function to find the largest number in an array. (0.5 Grade)
//• Input Example: [1, 3, 7, 2, 4]
//• Output Example: 7
function findMax(arr) {
    let max = arr[0];

    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }

    return max;
}

console.log(findMax([1, 3, 7, 2, 4]));



//14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
//• Input Example: name: "John", age: 30}
//• Output Example: ["name", "age"]
function getKeys(obj) {
    return Object.keys(obj);
}

let person_1 = {
    name: "John",
    age: 30
};

console.log(getKeys(person_1));


//15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
//• Input: "The quick brown fox"
//• Output: ["The", "quick", "brown", "fox"]
function splitWords(words) {
    let result_3 = words.split(" ");
    return result_3;
}

console.log(splitWords("The quick brown fox"));




//1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
// forEach() runs a function for each array element
//for...of loops through array elements and supports break and continue


//2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. 
//Hoisting: JavaScript moves declarations to the top of their scope
console.log(x);
var x_1 = 10;
//
//TDZ: It is the time before a let or const variable is initialized. Accessing it causes an error.
console.log(y);
let y_1 = 20;

//ReferenceError ReferenceError: Cannot access 'y' before initialization


//3. What are the main differences between == and ===? 
//== compares values and allows type conversion.


//=== compares both value and type without type conversion.
console.log(5 == "5");
console.log(5 === "5");

//4. Explain how try-catch works and why it is important in async operations.
//try: contains the code that may cause an error.


//catch: handles the error if it occurs.


//It is important in async operations to handle errors and prevent the program from stopping

//5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade
//What's the difference between type conversion and coercion? Provide examples of each
//Type Conversion: Changing a data type manually using functions |
// - Type Coercion: JavaScript automatically changes a data type .


// Type conversion
let x = "5";
let y = Number(x);

console.log(y);


// Type Coercion
let x2 = "5";
let y2 = x2 * 2;

console.log(y2);