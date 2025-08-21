// index.js
import { ErrorMiddleware } from '#modules/error/middleware.js'
import { registerUsersModule } from '#modules/users/index.js'
import express from 'express'
import './db/client.js'

const app = express()
app.use(express.json())

registerUsersModule(app, '/users')

app.use(ErrorMiddleware)

const port = 3000
app.listen(port, (error) => {
  if (error) {
    console.error(`Error starting server: ${error.message}`)
    return
  }

  console.log(`Server is running at http://localhost:${port}`)
})
