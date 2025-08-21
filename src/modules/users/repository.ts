import { db } from '#db/client.js'
import { usersTable } from '#db/schema.js'
import type { UserValidator } from '#modules/users/validator.js'
import { eq } from 'drizzle-orm'

export class UsersRepository {
  async findAll() {
    return db.select().from(usersTable)
  }

  async create(createDto: ReturnType<(typeof UserValidator)['create']>) {
    const [row] = await db.insert(usersTable).values(createDto).returning()

    return row
  }

  async findById(id: string) {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id))

    return user ?? null
  }
}
