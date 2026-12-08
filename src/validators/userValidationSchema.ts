import z from "zod";


const registerUserSchema = z.object({
    name: z.string()
    .trim()
    .min(3,"Name must contain at least 3 characters"),
    
    email: z.email("Email is required")
    .trim()
    .min(5, "Email must contain at least 5 characters")
    .toLowerCase(),

    phone: z.string()
    .trim()
    .min(10, "Phone number must contain at least 10 characters")
    .max(15, "Phone number must not exceed 15 characters"),


    password: z.string()
    .min(8, "Password must contain at least 8 characters")
    .max(16, "Password must not exceed 16 characters")

});

const loginUserSchema = z.object({
    email: z.email("Email is required")
    .trim()
    .min(5, "Email must contain at least 5 characters")
    .toLowerCase(),

   password: z.string()
    .min(8, "Password must contain at least 8 characters")
    .max(16, "Password must not exceed 16 characters")
});

export {registerUserSchema, loginUserSchema};