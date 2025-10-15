function greet(name, callback){
    console.log("helo" + name);
    callback();
}


greet("vibha", function(){
    console.log("welcome to callback!")
});