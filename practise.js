
const path= require('node:path')
const fs=require("node:fs")
const mypath=path.resolve("test1","practise.js")

fs.readFile(mypath,(error,data)=>{
    if(error)  
        console.log(error.message)
    else{
        console.log(data)
    }    
})
