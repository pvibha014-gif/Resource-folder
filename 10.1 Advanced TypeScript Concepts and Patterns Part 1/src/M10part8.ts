//type safe builder patterns with enforced chaining 
// part of advance ts

type User={
    name: string
    age:number
    address: string
}

class FluentBuilder{
    private user = {} as User;

    withName(name:string): FluentBuilder & {user:{name:string}}{
        return Object.assign(this,{user:{...this.user, name}});
    }
    withAge(age:number): FluentBuilder & {user:{age:number}}{
        return Object.assign(this,{user:{...this.user, age}});
    }
    withAddress(address:string): FluentBuilder & {user:{address:string}}{
        return Object.assign(this,{user:{...this.user, address}});
    }

    build(this:{user:User}){
     return this.user;
    }
}