import { usersTable } from '#db/schema.js'
import { createInsertSchema } from 'drizzle-zod'

export class UserValidator {
  static create(body: unknown) {
    return createInsertSchema(usersTable)
      .omit({
        id: true,
        created_at: true,
        updated_at: true,
      })
      .parse(body)
  }

  static findById(params: unknown) {
    return createInsertSchema(usersTable)
      .pick({
        id: true,
      })
      .required({
        id: true,
      })
      .parse(params)
  }

  static update(body: unknown, params: unknown) {
    return {
      body: createInsertSchema(usersTable)
        .omit({
          id: true,
          created_at: true,
          updated_at: true,
        })
        .partial()
        .parse(body),

      params: createInsertSchema(usersTable)
        .pick({
          id: true,
        })
        .required({
          id: true,
        })
        .parse(params),
    }
  }

  static delete(params: unknown) {
    return createInsertSchema(usersTable)
      .pick({
        id: true,
      })
      .required({
        id: true,
      })
      .parse(params)
  }
}
