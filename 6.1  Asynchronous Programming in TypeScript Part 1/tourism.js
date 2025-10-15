let is_company_open  = false;

function wait(ms){
    return new Promise((resolve, reject)=>{
        if(is_company_open){
            setTimeout(resolve, ms);
        } else{
            reject(console,log("tourist office is closed"));
        }
    });
}


async function touristoffice(){

    try{
        await wait(1000);
        console.log("customer has arrived");
        await wait(1000);
        console.log("planning the itinarary");
        await wait(2000);
        console.log("booking flights");
        await wait(3000);
        console.log("boooking hotels");
        await wait(2000);
        console.log("arranging local transport");
        await wait(1000);
        console.log("sending confirmation mail");
        await wait(2000);
        console.log(" trip is ready");
    }
    catch{
        console.log("sorry, we can not complete ur booking")

    }
    finally{
        console.log(" tourism offce is now closing for the day")
    }
}

touristoffice();