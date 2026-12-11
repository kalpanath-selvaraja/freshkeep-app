import { z } from "zod"
import { CATEGORIES } from '../types/item';

export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})


export const signUpSchema = z.object({
  email: z.email("Enter a vaild email"),
  password: z.string().min(6, "Password must be at least 6 characters."),
  confirmPassword : z.string().min(6, "Confirm your passsword")
})
.refine((data) => data.password === data.confirmPassword , {
  message: "Password don't match",
  path: ["confirmpassword"]
})


export const newItemSchema = z.object({
  name: z.string().trim().min(1, 'Enter a name'),
  brand: z.string().trim().optional(),
  category: z.enum(CATEGORIES),
  expiryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick an expiry date'),
});