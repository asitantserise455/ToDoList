//premitive
 
// 7 types : string, number, boolean,null , undefined, Symbol, BigInt

const score = 100
const scorevalue  =100.3

 let constLoggedIn  = false 
const outsideTemp = null;
let userEamail;


const id = Symbol('123')
const anotherId = Symbol('123')

// console.log(id === anotherId); // false

const bignumber = 9007199254740991n


//Refrence (non-premitive) 
// : Object, Array, Function
//Array, obect, functions

const heros = ["shaktiman", "nagraj", "doga"] //object 
let myObj = {
    name : "divya",
    age : 18
}

const myfunction = function() {
    console.log("Hello, World!");
}

console.log(typeof bignumber);