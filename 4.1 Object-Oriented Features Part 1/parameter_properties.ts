class User{
    constructor(public name:string, private email:string, protected number:number){

    }
}
const user1 = new User("vibha", "@mail.com", 12);
console.log(user1.name);
