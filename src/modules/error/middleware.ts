import { formatDrizzleError } from '#modules/error/drizzle-error.js'
import { DrizzleQueryError } from 'drizzle-orm'
import type { NextFunction, Request, Response } from 'express'

export function ErrorMiddleware(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (error instanceof DrizzleQueryError) {
    const formattedError = formatDrizzleError(error)

    return res.status(400).send(formattedError)
  }

  return res.status(500).send({
    code: 'INTERNAL_SERVER_ERROR',
    message: 'An unexpected error occurred.',
  })
}
