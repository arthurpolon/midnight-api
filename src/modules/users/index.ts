import { UsersController } from '#modules/users/controller.js'
import { UsersRouter } from '#modules/users/router.js'
import type { Express } from 'express'

export class UsersModule {
  prefix = '/users'

  controllerInstance: UsersController
  routerInstance: UsersRouter

  constructor(
    private controller: typeof UsersController,
    private router: typeof UsersRouter,
  ) {
    const controllerInstance = new this.controller()
    const routerInstance = new this.router(controllerInstance)

    this.controllerInstance = controllerInstance
    this.routerInstance = routerInstance
  }

  configure(app: Express) {
    app.use(this.prefix, this.routerInstance.router)
  }
}
