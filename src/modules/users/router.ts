import { UsersController } from '#modules/users/controller.js'
import { Router } from 'express'

export class UsersRouter {
  private router: Router

  constructor(private controller: UsersController) {
    this.router = Router()

    this.bindRoutes()
  }

  private bindRoutes = () => {
    this.router.get('/', this.controller.getAll.bind(this.controller))
    this.router.post('/', this.controller.create.bind(this.controller))
    this.router.get('/:id', this.controller.findById.bind(this.controller))
    this.router.put('/:id', this.controller.update.bind(this.controller))
    this.router.delete('/:id', this.controller.delete.bind(this.controller))
  }

  getInstance = () => {
    return this.router
  }
}
