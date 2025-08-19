import 'dotenv/config'
import z from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.url(),
  PORT: z.string().min(4).max(4).regex(/^\d+$/, 'Invalid port'),
})

export const env = envSchema.parse(process.env)
