import { prisma } from "@/lib/db/prisma";


// get all users
export async function getAllusers() {
    return prisma.user.findMany();
}

// create user
type NewUser = {
    name: string;
    email: string;
};

export async function CreateUser({ name, email} : NewUser) {
    return prisma.user.create({
        data: {
            name: name,
            email:email,
        },
    });
}



// update user
type Data = {
    name? : string,
    email? : string;
};

export async function UpdateUserById(id: string, data: Data) {
    return prisma.user.update({
        where: {
            id,
        },
        data: {
            name: data.name,
            email: data.email,
        },
    });
}



// delete user
export async function DeleteUserById(id:string) {
    return prisma.user.delete({
        where: {
            id,
        },
    });
}



// get filter users
export async function getFilterUsers(email:string) {
    return prisma.user.findUnique({
        where: {
            email:email
        }
    })
}



// get user by ID
export async function getUserById(id:string) {
    return prisma.user.findUnique({
        where: {id,},
    });
}

// get user by email 
export async function getUserByEmail(email:string) {
    return prisma.user.findUnique({
        where: {email,},
    });
}