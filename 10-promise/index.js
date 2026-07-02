// To overcome callback hell, you can use Promises. Promises provide a cleaner and more manageable way to handle asynchronous operations by chaining .then() and handling errors with .catch(). This improves readability and maintains vertical code flow instead of horizontal nesting.

// the promise object represents the eventual completion (or failure) of an asynchronous operation and its resulting value

// promise as an object that links producing code and consuming code

// In JavaScript, a promise is a good way to handle asynchronous operations. It is used to find out if the asynchronous operation is successfully completed or not.

// A promise may have one of three states.

// Pending
// Fulfilled
// Rejected

// To create a promise object, we use the Promise() constructor.

// let promise = new Promise(function(resolve, reject){
// do something
// });

// The Promise() constructor takes a function as an argument. The function also accepts two functions resolve() and reject().

// If the promise returns successfully, the resolve() function is called. And, if an error occurs, the reject() function is called.

// example

const payment = new Promise((resolve, reject) => {
    console.log("Payment is processing...");
})

const promise = new Promise((resolve, reject) => {
    let success = false;

    if (success) {
        resolve("Data loaded successfully");
    } else {
        reject("Something went wrong");
    }
})

.then((result)=>{
console.log(result)
})

.catch((error)=>{
    console.log(error) 
})


// const cart = ["shoes", "watch", "book", "phone"];

// // const cart = "";

// function createOrder(cart) {
//   const order = new Promise((resolve, reject) => {
//     if (cart.length === 0) {
//       reject("cart is empty");
//     }
//     setTimeout(() => {
//       resolve("12345");
//     }, 3000);
//   });

//   return order;
// }

// const shop = createOrder(cart);


// shop
//   .then((data) => {
//     console.log(data);
//   })
//   .then(() => {
//     throw new Error("payment failed");
//   })
//   .then(() => {
//     console.log("order placed successfully");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// example 3

//   const cart = ["Shoes", "Watch"];

// function createOrder(cart) {
//   return new Promise((resolve, reject) => {
//     if (cart.length === 0) {
//       reject("Cart is empty");
//       return;
//     }

//     setTimeout(() => {
//       resolve("12345");
//     }, 3000);
//   });
// }

// const shop = createOrder(cart);

// shop
//   .then((orderId) => {
//     console.log("Order ID:", orderId);
//     console.log("Payment successful");
//   })
//   .then(() => {
//     console.log("Order placed successfully");
//   })
//   .catch((err) => {
//     console.log(err);
//   });