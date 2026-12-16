// Custom modules
const math = require('./math')

let num1 = 10;
let num2 = 20;

add = math.addition(num1,num2);
console.log("Addition is: ",add);

sub = math.subtraction(num1,num2);
console.log("Subtraction is: ",sub);

mul = math.multiplication(num1,num2);
console.log("Multiplication is: ",mul);

div = math.division(num1,num2);
console.log("Division is: ",div);


// OS built in module info
const os = require('os')
console.log(os.totalmem())
console.log(os.platform())
console.log(os.homedir())
console.log(os.hostname())


const path = require('path')

console.log(path.basename('./app.js'))
console.log(path.dirname(__dirname))