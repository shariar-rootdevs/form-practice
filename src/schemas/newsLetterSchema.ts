import * as z from 'zod'

export const newsLetterFromSchema = z.object({
  email: z.string().min(1, 'Email is required').email({ message: 'Invalid Email ' }),
  termsAccepted: z.boolean().refine(val => val === true, {
    message: 'You must accept the terms and conditions',
  }),
})
