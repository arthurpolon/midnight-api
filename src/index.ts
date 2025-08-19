// index.js
import { UsersController } from '#modules/users/controller.js'
import { UsersModule } from '#modules/users/index.js'
import { UsersRouter } from '#modules/users/router.js'
import 'dotenv/config'
import express from 'express'
import './db/client.js'

const app = express()
app.use(express.json())

const userModule = new UsersModule(UsersController, UsersRouter)
userModule.configure(app)

const port = '3000'
app.listen(port, (error) => {
  if (error) {
    console.error(`Error starting server: ${error.message}`)
    return
  }

  console.log(`Server is running at http://localhost:${port}`)
})
