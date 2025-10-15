import { Controller, Get } from '@nestjs/common';


@Controller()
export class AppController{
    @Get('hello')
    sayHello(): string{
        return 'hello nestjs this is a good day to be coding'
    }
}


