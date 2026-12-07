import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma.js";


export const registerUser = async ({ name, email, password }) => {
    const existingUser = await prisma.user.findUnique({
        where:{
            email
        }
    })

    if(existingUser){
        throw new Error("EMAIL_ALREADY_EXISTS"); 
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await prisma.user.create({
        data:{
            name,
            email,
            passwordHash: hashedPassword,
            updatedAt: new Date(),
        },

        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true
        }
    });

    const token = jwt.sign(
        {userId: newUser.id},
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return {newUser, token}
}

export const loginUser = async ({email, password}) => {

    const loggedUser = await prisma.user.findUnique({
        where:{
            email
        },
        select:{
            id: true,
            name: true,
            email: true,
            passwordHash: true,
            createdAt: true
        }
    })

    if(!loggedUser){
        throw new Error("INVALID_CREDENTIALS");
    }

    const isRightPassword = await bcrypt.compare(password, loggedUser.passwordHash);

    if(!isRightPassword){
        throw new Error("INVALID_CREDENTIALS")
    }

    const token = jwt.sign(
        {userId: loggedUser.id},
        process.env.JWT_SECRET,
        {expiresIn: "7d" }
    )

    const user = {
        id: loggedUser.id,
        name: loggedUser.name,
        email: loggedUser.email,
        createdAt: loggedUser.createdAt
    }

    return {user, token}
}

export const getUserById = async(userId) => {
    const user = await prisma.user.findUnique({
        where:{
            id: userId
        },
        select:{
            id: true,
            name: true,
            email: true,
            createdAt: true,
        }
    })
    
    return user
}