
// for loop

for (let i = 1; i <= 100; i++) {
  console.log(i);
}

//while loop

let i1 = 0;

while (i1 < 10) {
  console.log("i1", i1);
  i1++;
}


// let i = 10;

// do {
//     console.log("Hello");
// } while (i < 5);


// let fruits = ["Apple", "Orange", "Banana", "Mango"];
// let i = 0;

// do {
//     console.log(fruits[i]);
//     i++;
// } while (i < fruits.length);


// for in loop


let student = {
    name: "Utsav",
    age: 22,
    city: "Ahmedabad"
};

for (let key in student) {
    console.log(key + " : " + student[key]);
}


// for off

let students = ["Utsav", "jay", "Amit",];

let student ={
  name:"dharmik",
  age: 12,
}

// for (let student of students) {
//     console.log(student);
// }


const name = 'utsav';

console.log("name :", name)