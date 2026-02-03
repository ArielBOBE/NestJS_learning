import { Body, Controller, Delete, Get, 
    Param, Patch, Post, Query, ParseIntPipe, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users') // indicates the route '/users'
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

   @Get() // GET /users or /users?role=value
   findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    return this.usersService.findAll(role) // array of users
   }

   @Get(':id') // GET /users/:id, specific user
   findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id)
   }

   @Post()
   create(@Body(ValidationPipe) user: CreateUserDto) { // request body
    return this.usersService.create(user)
   }

   @Patch(':id')
   update(@Param('id', ParseIntPipe, ) id: number, @Body(ValidationPipe) userUpdate: UpdateUserDto) {
    return this.usersService.update(id, userUpdate)
   }

   @Delete(':id')
   delete(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.delete(id)
   }
}
