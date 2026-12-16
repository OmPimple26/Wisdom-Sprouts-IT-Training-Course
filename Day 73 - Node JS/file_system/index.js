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

fs.appendFileSync('./demo.txt',"\n*****This is second line.....\n")

const dataAfterAppend = fs.readFileSync('./demo.txt', 'utf8')
console.log(dataAfterAppend)

// try{
//     fs.unlinkSync('./demo.txt')
//     console.log('File deleted')
// }catch(error){
//     console.log(error, "Error")
// }