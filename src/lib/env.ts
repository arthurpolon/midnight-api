import 'dotenv/config'
import z from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.url(),
  PORT: z.coerce.number().min(1024).max(65535),
})

export const env = envSchema.parse(process.env)
