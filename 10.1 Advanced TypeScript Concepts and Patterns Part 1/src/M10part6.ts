// type safe builder patterns 

// design pattern where an object is constructed step by step! (using chained method calls)

interface User{
    name: string
    age:number
    address: string
}

class UserBuilder{
    private user: Partial<User> ={};
    setName(name:string):this{
        this.user.name = name;
        return this;
    }
    setAge(age:number):this{
        this.user.age = age;
        return this;
    }
    setAddress(address:string):this{
        this.user.address = address;
        return this;
    }
    build():User{
        if(!this.user.name || !this.user.age|| !this.user.address){
            throw new Error("missing fields");
        }
        return this.user as User;
    }
    
}

 const user = new UserBuilder()
 .setName("vibha")
 .setAge(30)
 .setAddress("dubai")
 .build();

 console.log(user);

 