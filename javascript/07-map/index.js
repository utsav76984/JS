 

 /// map

//  const fruits=[
//     'apple',
//     'banana',
//     'orange',
//     'grapes'
//  ]


// let fruitsArray = fruits.map((fruits) => {
//   return fruits;
// });


// foreach

// const fruits = ["Apple", "Banana", "Mango"];

// fruits.forEach((fruit) => {
//     console.log(fruit);
// });


///filter methode

// const personDetails =[
//   {name:'utsav', age: 20, city:'bhavanagar', profession:'engineer'},
//   {name:'meet', age: 21, city:'surat', profession:'teacher'},
//   {name:'yash', age: 22, city:'botad', profession:'docter'},
//   {name:'dhruv', age: 23, city:'rajkot', profession:'devloper'},
// ]

// const personage = personDetails.filter((x)=>x.age>21);

// console.log(personage); 

///reduce

const numbers = [10, 20, 30, 40];

const sum = numbers.reduce((total, num) => {
    return total + num;
}, 500);

console.log(sum);