// Q1. Create an object for a book (title, author, price)

let book = {
    title: "Harry Potter",
    author: "J.K. Rowling",
    price: 100
};

console.log(book.title);
console.log(book["author"]);
console.log(book.price);

// Harry Potter
// J.K. Rowling
// 100


// Q2. Create a nested object (user with address and location)

let user = {
    name: "Parikshit",
    age: 20,
    address: {
        location: "Pune"
    }
};

console.log(user.address.location);

// Pune


// Q3. Destructure name and age from a student object

let student = {
    name: "Rahul",
    age: 20,
    course: "B.Tech"
};

let { name, age } = student;

console.log(name);
console.log(age);

// Rahul
// 20


// Q4. Loop through keys and values of an object

for (let key in student) {
    console.log(key, student[key]);
}

// name Rahul
// age 20
// course B.Tech


// Q5. Convert object to array using Object.entries()

let studentArray = Object.entries(student);

console.log(studentArray);

// [ [ 'name', 'Rahul' ], [ 'age', 20 ], [ 'course', 'B.Tech' ] ]


// Q6. Copy an object using spread operator

let studentCopy = { ...student };

console.log(studentCopy);

// { name: 'Rahul', age: 20, course: 'B.Tech' }


// Q7. Create a deep copy of an object with nested structure

let user1 = {
    name: "Parikshit",
    address: {
        city: "Pune"
    }
};

let user2 = JSON.parse(JSON.stringify(user1));

user2.address.city = "Mumbai";

console.log(user1.address.city);
console.log(user2.address.city);

// Pune
// Mumbai


// Q8. Use optional chaining to safely access deep values

console.log(user1.address?.city);

// Pune

console.log(user1.address?.location?.country);

// undefined


// Q9. Use a variable as a key using computed properties

let keyName = "course";

let student2 = {
    name: "Parikshit",
    age: 20,
    [keyName]: "B.Tech CSE"
};

console.log(student2.course);

// B.Tech CSE


// Q10. Access the computed property using bracket notation

console.log(student2[keyName]);

// B.Tech CSE