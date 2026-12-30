/*
datatypes in js 
number
string
boolean
undefined
null
object
bigint
*/
var num = 10; //number
const num1 = 20; //number
let str = "Hello"; //string
//we dont used in var becoz it is block scope so its better to use let and const
const isTrue = true; //boolean

let num2 = 30; //number
num2 = 40;
console.log(num2); //40

// num1=30;
console.log(num1); //error because const value cannot be changed

//undefined
let num3;
console.log(num3); //undefined  A variable that has been declared but not assigned a value.

//null
let num4 = null;
console.log(num4); //null Represents an intentional absence of any value.

//symbol
let sym = Symbol('description');
console.log(sym); //Symbol(description)immutable values, often used as object keys.