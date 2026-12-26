// let arr = [1,2,3,4,5];
// arr.push(6);
// arr.pop();
// arr.shift();
// arr.unshift(0);
// arr.reverse();

// let sort = arr.sort(function(a, b) {
//     return a -b;
// });

// console.log(arr);
// console.log(sort);

let arr = [22,45,6,23,56];

// arr.forEach(function (val) {
//     console.log(val + 5);
// });

// let newarr = arr.map(function(val) {
//     if (val > 10) {return val;}
// });

// console.log(newarr);

// 

// Q1. Create an array of student names and print each student.

let students = ["Rahul", "Parikshit", "Amit", "Sneha"];

students.forEach(function(student) {
    console.log(student);
});

// Rahul
// Parikshit
// Amit
// Sneha


// Q2. Access and update an array element.

let marks = [90, 85, 78, 92];

console.log(marks[1]);

marks[2] = 80;

console.log(marks);

// 85
// [90, 85, 80, 92]


// Q3. Add and remove elements using push(), pop(), shift(), unshift().

let fruits = ["Apple", "Banana", "Mango"];

fruits.push("Orange");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.unshift("Grapes");
console.log(fruits);

fruits.shift();   

// [ 'Apple', 'Banana', 'Mango', 'Orange' ]
// [ 'Apple', 'Banana', 'Mango' ]
// [ 'Grapes', 'Apple', 'Banana', 'Mango' ]
// [ 'Apple', 'Banana', 'Mango' ]


// Q4. Remove elements using splice().

let numbers = [10, 20, 30, 40, 50];

numbers.splice(1, 2);

console.log(numbers);

// [10, 40, 50]


// Q5. Extract elements using slice().

let nums = [10, 20, 30, 40, 50];

let result = nums.slice(1, 4);

console.log(result);
console.log(nums);

// [20, 30, 40]
// [10, 20, 30, 40, 50]


// Q6. Reverse an array.

let colors = ["Red", "Green", "Blue"];

colors.reverse();

console.log(colors);

// [ 'Blue', 'Green', 'Red' ]


// Q7. Map prices to include 18% GST.

let prices = [100, 200, 300];

let gstPrices = prices.map(function(price) {
    return price * 1.18;
});

console.log(gstPrices);

// [118, 236, 354]


// Q8. Filter even numbers.

let numbers2 = [1, 2, 3, 4, 5, 6];

let evenNumbers = numbers2.filter(function(num) {
    return num % 2 === 0;
});

console.log(evenNumbers);

// [2, 4, 6]


// Q9. Reduce salaries to calculate total payroll.

let salaries = [20000, 25000, 30000, 35000];

let total = salaries.reduce(function(acc, salary) {
    return acc + salary;
}, 0);

console.log(total);

// 110000


// Q10. Find the first student with grade A.

let grades = [
    { name: "Rahul", grade: "B" },
    { name: "Amit", grade: "A" },
    { name: "Sneha", grade: "A" }
];

let studentA = grades.find(function(student) {
    return student.grade === "A";
});

console.log(studentA);

// { name: 'Amit', grade: 'A' }


// Q11. Write a function to reverse an array.

function reverseArray(arr) {
    return arr.reverse();
}

console.log(reverseArray([1, 2, 3, 4]));

// [4, 3, 2, 1]


// Q12. Sort an array of ages in ascending order.

let ages = [25, 18, 30, 12, 22];

ages.sort(function(a, b) {
    return a - b;
});

console.log(ages);

// [12, 18, 22, 25, 30]


// Q13. Destructure the first two elements of an array.

let names = ["Rahul", "Parikshit", "Amit"];

let [first, second] = names;

console.log(first);
console.log(second);

// Rahul
// Parikshit


// Q14. Use some() to check if any student failed.

let studentMarks = [85, 72, 35, 90];

let failed = studentMarks.some(function(mark) {
    return mark < 40;
});

console.log(failed);

// true


// Q15. Use every() to check if all students passed.

let studentMarks2 = [85, 72, 55, 90];

let allPassed = studentMarks2.every(function(mark) {
    return mark >= 40;
});

console.log(allPassed);

// true


// Q16. Use find() to find the first number greater than 50.

let numbers3 = [20, 35, 60, 80, 90];

let found = numbers3.find(function(num) {
    return num > 50;
});

console.log(found);

// 60


// Q17. Use includes() to check if an item exists.

let subjects = ["HTML", "CSS", "JavaScript", "React"];

console.log(subjects.includes("JavaScript"));
console.log(subjects.includes("Python"));

// true
// false


// Q18. Use indexOf() to find the position of an element.

console.log(subjects.indexOf("React"));
console.log(subjects.indexOf("Python"));

// 3
// -1


// Q19. Use join() to convert an array into a string.

let skills = ["HTML", "CSS", "JavaScript"];

console.log(skills.join(", "));

// HTML, CSS, JavaScript


// Q20. Copy an array and add a new item using spread operator.

let original = [1, 2, 3];

let copy = [...original, 4];

console.log(copy);
console.log(original);

// [1, 2, 3, 4]
// [1, 2, 3]


// Q21. Combine two arrays using spread operator.

let frontend = ["HTML", "CSS"];
let backend = ["Node", "MongoDB"];

let fullStack = [...frontend, ...backend];

console.log(fullStack);

// [ 'HTML', 'CSS', 'Node', 'MongoDB' ]


// Q22. Use forEach() to print numbers.

let numbers4 = [10, 20, 30];

numbers4.forEach(function(num) {
    console.log(num);
});

// 10
// 20
// 30


// Q23. Use map() to double every number.

let numbers5 = [1, 2, 3, 4];

let doubled = numbers5.map(function(num) {
    return num * 2;
});

console.log(doubled);

// [2, 4, 6, 8]


// Q24. Use filter() to find ages above 18.

let ages2 = [12, 16, 19, 21, 15, 25];

let adults = ages2.filter(function(age) {
    return age >= 18;
});

console.log(adults);

// [19, 21, 25]


// Q25. Check the length of an array.

let cities = ["Pune", "Mumbai", "Delhi", "Nashik"];

console.log(cities.length);

// 4
