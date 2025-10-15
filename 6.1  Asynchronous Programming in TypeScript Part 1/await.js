async function order(){
    try{
        await Abcdef; //whatever computation required- fetch
    }
    catch(error){
        console.log("abcdef doess not exist ");
    }
    finally{
        console.log("runs anyway")
    }
}


order().then(()=>{
    console.log("iehsjlal");
})