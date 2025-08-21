import { usersTable } from '#db/schema.js'
import { createInsertSchema } from 'drizzle-zod'

export class UserValidator {
  static create(object: unknown) {
    return createInsertSchema(usersTable)
      .omit({
        id: true,
        created_at: true,
        updated_at: true,
      })
      .parse(object)
  }

  static findById(object: unknown) {
    return createInsertSchema(usersTable)
      .pick({
        id: true,
      })
      .required({
        id: true,
      })
      .parse(object)
  }
}
