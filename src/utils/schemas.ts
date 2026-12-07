import { z } from "zod"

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
