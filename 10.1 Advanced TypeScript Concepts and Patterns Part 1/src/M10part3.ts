// generic repository pattern

interface Entity{
    id:string;
}

class Repository<T extends Entity>{
    private data: T[]= [];
    add(item:T):void{
        this.data.push(item);
    }

    findById(id:string):T | undefined{
        return this.data.find(item => item.id === id);
    }
 }

 
 interface User extends Entity{
    name: string;

 }

 const userrepo = new Repository<User>();
 userrepo.add({id:"1", name :" ruchi"});
 console.group(userrepo.findById("1")); 
 