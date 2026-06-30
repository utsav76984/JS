// a javascript variable is a container for shorting data. for example

//we can define a variable in js usent 3 types 
// 1)vAr 
// 2) let 
// 3)const


//EXAPMLE

// 1)

//  var is function-scoped. It is accessible only inside the function where it is declared.

function pro(){
    var name='Utsav Kalathiya';
         console.log("person ->", name);
}

pro();


// // variable declaration
// let num;
// // variable assignment
// num = 50;
// console.log(num);


//2)

// using ES6 we can define variable in JS using let and const

// USING LET WE CAN DEFINE  VARIABLE IN JS 

// let has a block scope which means variable define using let can only be accessed in block it's not accessible outside of block


// exaple 


function checkBlockScope(){
    let massage ="hello from the function:";

    if(true){
        let blockmassage ="heloo from the block";
        console.log(blockmassage) 
    }
    //   console.log(message);  
}

checkBlockScope();



