import { db } from '#db/client.js'
import { usersTable } from '#db/schema.js'
import type { UserValidator } from '#modules/users/validator.js'

export class UsersRepository {
  async findAll() {
    return db.select().from(usersTable)
  }

  async create(createDto: ReturnType<(typeof UserValidator)['create']>) {
    const [row] = await db.insert(usersTable).values(createDto).returning()

    return row
  }
}
