import * as z from 'zod'

export const registrationSchema = z
  .object({
    username: z.string().min(3, 'Username must be at least 3 characters'),
    password: z.string().min(5, 'Password must be at least 5 characters'),
    confirmPassword: z.string(),
    age: z.number(),
    email: z.string().min(1, 'Email is required').email({ message: 'Invalid Email ' }),
    confirmEmail: z.string(),
  })
  // 1️⃣ username cannot contain spaces
  .refine(data => !data.username.includes(' '), {
    message: 'Username cannot contain spaces',
    path: ['username'],
  })
  // 2️⃣ age must be between 18 and 100
  .refine(data => data.age >= 18 && data.age <= 100, {
    message: 'Age must be between 18 and 100',
    path: ['age'],
  })
  // 3️⃣ superRefine for cross-field validations
  .superRefine((data, ctx) => {
    // Password match
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Passwords do not match',
        path: ['confirmPassword'],
      })
    }

    // Email match
    if (data.email !== data.confirmEmail) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Emails do not match',
        path: ['confirmEmail'],
      })
    }
  })
