import { z } from 'zod'
import { BaseSchema } from './@base-schema'

export const LoginSchema = BaseSchema.pick({
  username: true,
  password: true,
})

export const ForgotPasswordSchema = BaseSchema.pick({
  email: true,
})

export type LoginInputs = z.infer<typeof LoginSchema>
export type ForgotPasswordInputs = z.infer<typeof ForgotPasswordSchema>
