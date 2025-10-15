import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [{id:1, name: 'anamika'}];
    findAll(){
        return this.users;
    }
    findOne(id:string){
        return this.users.find(u=> u.id === Number(id));
    }
    create(){
        const newUser = {id: Date.now(), name: 'new you'};
        this.users.push(newUser);
        return newUser;
    }
}
