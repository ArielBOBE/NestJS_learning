import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';

@Controller('users') // indicates the route '/users'
export class UsersController {

   @Get() // GET /users or /users?role=value
   findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    return [] // array of users
   }

   @Get(':id') // GET /users/:id, specific user
   findOne(@Param('id') id: string) {
    return { id }
   }

   @Post()
   create(@Body() user: {}) { // request body
    return user
   }

   @Patch(':id')
   update(@Param('id') id: string, @Body() userUpdate: {}) {
    return {id, ...userUpdate}
   }

   @Delete(':id')
   delete(@Param('id') id: string) {
    return {id}
   }
}
