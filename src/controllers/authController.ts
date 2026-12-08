import { prisma } from "../config/db";
import { Request, Response } from "express";
import bcrypt from "bcryptjs";

const register = async (req: Request, res: Response) => {
    
    const { name, email, phone, password } = req.body;

    const userExists = await prisma.user.findUnique({
        where: {
            email: email
        }
    })   
    
    if (userExists) {
        return res.status(400).json({ message: "User already exists"})
    }

    const  createUser = await prisma.user.create({
        data: {
            name, 
            email,
            phone,
            password
        }
    })


    res.status(201).json({ message: "User created successfully", user: createUser})
}

const login = async (req: Request, res: Response) => {
    const  { email, phone, password} = req.body;



    const user = await prisma.user.findUnique({
        where: {
            email: email
        }
    })
}




const logout = async (req: Request, res: Response) => {
    try {
      const authHeader = req.headers.authorization;
      const refreshToken = req.cookies?.refreshToken;

      if (refreshToken) {
        await prisma.refreshToken.updateMany({
          where: {
            tokenHash: refreshToken,
          },
          data: {
            revoked: true,
            used: true,
          },
        });
      }

      if (authHeader && authHeader.startsWith("Bearer ")) {
        // client should remove access token on frontend
      }

      res.clearCookie("refreshToken");
      return res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
      console.error("Logout error:", error);
      return res.status(500).json({ message: "Failed to logout" });
    }
}

export { register, login, logout };