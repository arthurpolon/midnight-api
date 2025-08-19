import { UsersController } from '#modules/users/controller.js'
import { Router } from 'express'

export class UsersRouter {
  router: Router

  constructor(private usersController: UsersController) {
    this.router = Router()

    this.router.get('/', this.usersController.getAll)
    this.router.post('/', this.usersController.create)
    this.router.get('/:id', this.usersController.findById)
    this.router.put('/:id', this.usersController.update)
    this.router.delete('/:id', this.usersController.delete)
  }
}
