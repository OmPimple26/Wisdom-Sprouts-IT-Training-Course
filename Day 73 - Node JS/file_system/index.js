const fs = require('fs')

fs.writeFileSync('./demo.txt',"This is first line...\n")

// fs.readFileSync('./demo.txt',(err,data)=>{
//     if(err){
//         throw err;
//     }else{
//         console.log(data);
//     }
// })

const data = fs.readFileSync('./demo.txt', 'utf8')
console.log(data)