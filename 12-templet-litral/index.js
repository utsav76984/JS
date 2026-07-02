    // let user = {
    //     name:'utsav',
    //     age:20,
    //     city:'ahmedabad'
    // }

    // console.log(`Name : ${user.name} , Age : ${user.age} , City : ${user.city}`);

// let fruits = ["Banana", "Apple", "Mango", "Orange"];

// fruits.sort().reverse();

// console.log(fruits);

//rest peramiter

function sum(...numbers){
    console.log(numbers);
}

sum(10,20,30,40);

function student(name, age, ...subjects){
    console.log(name, age, subjects);
}

student("Utsav", 20, "Maths", "Science", "English"); 