let is_company_open = false;

let book = (time, work) =>{
    return new Promise((resolve, reject)=>{
        if(is_company_open){
            setTimeout(()=>{
                resolve(work());
            }, time);
        } else{
            reject(console.log("our tourist company is closed"));
        }
    });

};

book(1000, ()=>console.log("booking a trip"))
.then(()=>{
    return book(500, ()=> console.log("planning itinerary...."));
})
.then(()=>{
    return book(2000, ()=> console.log(" booking flight"));
})
.then(()=>{
    return book(1500, ()=> console.log(" booking hotel"));
})
.then(()=>{
    return book(500, ()=> console.log(" arranging local transport"));
})
.then(()=>{
    return book(1000, ()=> console.log(" sending confirmation mail"));
})
.then(()=>{
    return book(1000, ()=> console.log("trip ready for customer"));
})
.catch(()=>{
    console.log("some error occured");
})
.finally(()=>{
    console.log("shop closes on sunday");
})