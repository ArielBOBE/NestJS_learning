import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable() // attach metadata that this class can be managed by nest 
export class UsersService {
    private users = [
        {
            "id": 1,
            "name": "Leanne Graham",
            "email": "Sincere@april.biz",
            "role": "INTERN",
        },
        {
            "id": 2,
            "name": "Ervin Howell",
            "email": "Shanna@melissa.tv",
            "role": "INTERN",
        },
        {
            "id": 3,
            "name": "Clementine Bauch",
            "email": "Nathan@yesenia.net",
            "role": "ENGINEER",
        },
        {
            "id": 4,
            "name": "Patricia Lebsack",
            "email": "Julianne.OConner@kory.org",
            "role": "ENGINEER",
        },
        {
            "id": 5,
            "name": "Chelsey Dietrich",
            "email": "Lucio_Hettinger@annie.ca",
            "role": "ADMIN",
        }
    ]

    findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        if (role) {
            const rolesArray = this.users.filter(user => user.role === role)

            if (rolesArray.length === 0) throw new NotFoundException('User Role Not Found')
            return rolesArray
        }

        return this.users
    }

    findOne(id: number) {
        const user = this.users.find(user => user.id === id)

        if (!user) {
            throw new NotFoundException('User not found')
        }

        return user
    }

    create(user: CreateUserDto) {
        const usersByHighestId = [...this.users].sort((a,b) => b.id - a.id) // sort by ids descending

        const newUser = {
            id: usersByHighestId[0].id + 1,
            ...user
        }

        this.users.push(newUser)
        return newUser
    }

    update(id: number, updatedUser: UpdateUserDto) {
        this.users = this.users.map(user => { // runs the given function for each user entry
            if (user.id === id) {
                return {...user, ...updatedUser} // spreads existing user, updated user overwrites the existing properties if not inputted in the field 
            }

            return user
        })

        return this.findOne(id)
    }

    delete(id:number) {
        const removedUser = this.findOne(id)

        this.users = this.users.filter(user => user.id !== id) // keep all innocent users, and make current db == that
        
        return removedUser
    }
}
