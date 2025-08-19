import { usersTable } from '#db/schema.js'
import { createInsertSchema } from 'drizzle-zod'

export class UserValidator {
  static create(object: Record<string, any>) {
    return createInsertSchema(usersTable)
      .omit({
        id: true,
        created_at: true,
        updated_at: true,
      })
      .parse(object)
  }
}
