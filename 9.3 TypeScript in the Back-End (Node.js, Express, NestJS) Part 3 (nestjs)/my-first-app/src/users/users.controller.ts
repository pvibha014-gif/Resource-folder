import { Controller, Get, Post, Param} from '@nestjs/common';
import { UsersService } from './users.service';


@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService){}

    @Get()
        getAllUsers(){
            return this.usersService.findAll();       
    }
    @Get(':id')
    getUser(@Param('id') id:string){
        return this.usersService.findOne(id);
    }
    @Post()
    createUser(){
        return this.usersService.create();
    }
}
