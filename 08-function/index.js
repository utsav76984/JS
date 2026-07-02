// function 

// function jsfunction(){
//     console.log('hello utsa kalathiya')
// }

// jsfunction();


// let play = function game() {
//     console.log('playing game')
// }

// play();

// // 'game' is a parameter in the function definition
// function play(game) {
//   console.log("The game name is " + game);
// }

// // 'cricket' is an argument passed during the function call
// play("cricket");


///  arrow function
// const arrow = () =>{
//  console.log("more information")
// }

// arrow();


///invoke function

// (function life(){
//     console.log('hello utsav');
// })();



// let person={
//     firstname:'Utsav',
//     lastname:'Kalathiya',
//     age: 22
// }

// // console.log(person.firstname);
// console.log(person.lastname);

// person.firstname="Daruv";

// console.log(person.firstname);

// delete person.height;

// // console.log(person.height);

// person.sayhello =function(){
//     console.log("hello")
// }

// person.sayhello();


// function greet(){
//     console.log("babita")
// }

// person.sayhello = greet;


//// callback function

// function a(start){
    
//     setInterval(function(){
//         console.log("hello kalathiya");
//         start()
//     },2000)
// }

// a(function b(){
//     console.log("hello utsav");
// });

//exapmle


function greet() {
  console.log("Hello");
}

function execute(callback) {
  callback();
}

// execute(greet);