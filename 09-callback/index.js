
//========================== callback function================================================

// function greet() {
//   console.log("Hello");
// }

// function execute(callback) {
//   callback();
// }

// execute(greet);


// function first(callback) {
//     console.log("First function");
//     callback();
// }

// function second() {
//     console.log("Second function");
// }
// first(second);


//============================= callback hell example===================================

// function login(callback) {
//     setTimeout(() => {
//         console.log("Login Successful");
//         callback();
//     }, 1000);
// }


// function getUser(callback) {
//     setTimeout(() => {
//         console.log("User Data Loaded");
//         callback();
//     }, 1000);
// }

// function getOrders(callback) {
//     setTimeout(() => {
//         console.log("Orders Loaded");
//         callback();
//     }, 1000);
// }

// login(function () {
//     getUser(function () {
//         getOrders(function () {
//             console.log("All Tasks Completed");
//         });
//     });
// });


//============================= promise example ===================================

// function login() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Login Successful");
//             resolve();
//         }, 1000);
//     });
// }

// function getUser(){
//     return new Promise((resolve) => {
//         setTimeout(()=>{
//             console.log("user data loaded");
//             resolve();
//         },2000)
//     })
// }

// function getOrders(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             console.log("orders loaded");
//             resolve();
//         },2000)
//     })
// }

// login()
// .then(()=>getUser())
// .then(()=>getOrders())
// .then(()=>console.log("All Tasks Completed"))


//============================= async await example ===================================

function login() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Login Successful");
            resolve();
        }, 1000);
    });
}


function getUser(){
    return new Promise((resolve) => {
        setTimeout(()=>{
            console.log("user data loaded");
            resolve();
        },2000)
    })
}

function getOrders(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("orders loaded");
            resolve();
        },2000)
    })
}


function payment(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("payment done");
            resolve();
        },2000)
    })
}

async function start(){
    await login();
    await getUser();
    await getOrders();
    await payment();
    console.log("All Tasks Completed"); 
}
// call the function
start();



//=======================================================*******************************===========================================================

// example


// function a(start){
    
//     setInterval(function(){
//          clearTimeout(stop);
//         console.log("hello kalathiya");
//         start()
//     },2000)
// }
// let stop;
// a(function b(){  
//     console.log("hello utsav");
// });


// function a(start) {
//     let stop = setInterval(function () {
//         console.log("hello kalathiya");
//         start();

//         clearInterval(stop); // Stops after first execution
//     }, 2000);
// }

// a(function b() {
//     console.log("hello utsav");
// }); 


// settime out

// const currentYear=()=>{
//     console.log("checking current year")

//     setTimeout(()=>{
//     let currentYear = new Date().getFullYear();
//     console.log("currenYear",currentYear)

//     },7000)
// }

// currentYear();


// function welcome() {
//     console.log("Loading...");

//     setTimeout(() => {
//         console.log("Welcome Utsav");
//     }, 3000);
// }
// welcome();

