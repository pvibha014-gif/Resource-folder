// settimeout 


console.log("booking a flight");
 
setTimeout(() =>{
  console.log("hotel confirmed");
}, 2000);



const { read } = require('fs');

const fs = require('fs').promises;


async function readFile(){
try{
  const data = await fs.readFile('data.txt', 'utf-8');
  console.log(data);
}
catch(error){
    console.error("error reading file")


}
}

readFile();

console.log("trip confirmed");