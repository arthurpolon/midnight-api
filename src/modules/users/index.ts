import { UsersController } from '#modules/users/controller.js'
import { UsersRepository } from '#modules/users/repository.js'
import { UsersRouter } from '#modules/users/router.js'
import type { Express } from 'express'

export function registerUsersModule(app: Express, prefix = '/users') {
  const repo = new UsersRepository()
  const controller = new UsersController(repo)
  const router = new UsersRouter(controller)

  app.use(prefix, router.getInstance())

  return { repo, controller, router }
}
