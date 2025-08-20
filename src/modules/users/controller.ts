import type { UsersRepository } from '#modules/users/repository.js'
import type { Request, Response } from 'express'
import { UserValidator } from './validator.js'

export class UsersController {
  constructor(private repo: UsersRepository) {}

  async getAll(req: Request, res: Response) {
    const users = await this.repo.findAll()

    return res.json(users)
  }

  async findById(req: Request, res: Response) {}

  async create(req: Request, res: Response) {
    const parsedBody = UserValidator.create(req.body)

    const newUser = await this.repo.create(parsedBody)

    return res.json(newUser)
  }

  async update(req: Request, res: Response) {}

  async delete(req: Request, res: Response) {}
}
