import { db } from '#db/client.js'
import { usersTable as users } from '#db/schema.js'
import type { UserValidator } from '#modules/users/validator.js'
import { eq } from 'drizzle-orm'

export class UsersRepository {
  async findAll() {
    return db.select().from(users)
  }

  async findById(id: string) {
    const [user] = await db.select().from(users).where(eq(users.id, id))

    return user ?? null
  }

  async create(createDto: ReturnType<(typeof UserValidator)['create']>) {
    const [row] = await db.insert(users).values(createDto).returning()

    return row
  }

  async update(
    id: string,
    updateDto: ReturnType<(typeof UserValidator)['update']>['body'],
  ) {
    const [updatedUser] = await db
      .update(users)
      .set({
        ...updateDto,
      })
      .where(eq(users.id, id))
      .returning()

    return updatedUser
  }

  async delete(id: string) {
    await db.delete(users).where(eq(users.id, id))
  }
}
