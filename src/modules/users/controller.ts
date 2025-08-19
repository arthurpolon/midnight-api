import { db } from '#db/client.js'
import { usersTable } from '#db/schema.js'
import type { Request, Response } from 'express'
import { UserValidator } from './validator.js'

export class UsersController {
  async getAll(req: Request, res: Response) {
    const users = await db.select().from(usersTable)

    return res.json(users)
  }

  async findById(req: Request, res: Response) {}

  async create(req: Request, res: Response) {
    const parsedBody = UserValidator.create(req.body)

    await db.insert(usersTable).values(parsedBody)

    return res.send('ok')
  }

  async update(req: Request, res: Response) {}

  async delete(req: Request, res: Response) {}
}
