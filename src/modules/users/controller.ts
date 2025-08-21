import { BadRequestError } from '#modules/error/bad-request.js'
import { NotFoundError } from '#modules/error/not-found.js'
import type { UsersRepository } from '#modules/users/repository.js'
import type { Request, Response } from 'express'
import { UserValidator } from './validator.js'

export class UsersController {
  constructor(private repo: UsersRepository) {}

  async getAll(req: Request, res: Response) {
    const users = await this.repo.findAll()

    return res.json(users)
  }

  async findById(req: Request, res: Response) {
    const params = UserValidator.findById(req.params)

    const user = await this.repo.findById(params.id)

    if (!user) {
      throw new NotFoundError(`User with ID ${params.id} not found`)
    }

    return res.json(user)
  }

  async create(req: Request, res: Response) {
    const body = UserValidator.create(req.body)

    const newUser = await this.repo.create(body)

    return res.json(newUser)
  }

  async update(req: Request, res: Response) {
    const { body, params } = UserValidator.update(req.body, req.params)

    if (Object.keys(body).length === 0) {
      throw new BadRequestError('No valid fields to update')
    }

    const updatedUser = await this.repo.update(params.id, body)

    if (!updatedUser) {
      throw new NotFoundError(`User with ID ${params.id} not found`)
    }

    return res.json(updatedUser)
  }

  async delete(req: Request, res: Response) {
    const params = UserValidator.delete(req.params)

    await this.repo.delete(params.id)

    return res.status(204).send()
  }
}
