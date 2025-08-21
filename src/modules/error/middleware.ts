import { BadRequestError } from '#modules/error/bad-request.js'
import { formatDrizzleError } from '#modules/error/drizzle-error.js'
import { NotFoundError } from '#modules/error/not-found.js'
import { formatZodErrors } from '#modules/error/zod-error.js'
import { DrizzleQueryError } from 'drizzle-orm'
import type { NextFunction, Request, Response } from 'express'
import { ZodError } from 'zod'

export function ErrorMiddleware(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.error(error)

  if (error instanceof DrizzleQueryError) {
    const formattedError = formatDrizzleError(error)

    return res.status(400).send(formattedError)
  }

  if (error instanceof NotFoundError) {
    return res.status(404).send({
      code: 'NOT_FOUND',
      message: error.message,
    })
  }

  if (error instanceof BadRequestError) {
    return res.status(400).send({
      code: 'BAD_REQUEST',
      message: error.message,
    })
  }

  if (error instanceof ZodError) {
    return res.status(400).send({
      code: 'VALIDATION_ERROR',
      errors: formatZodErrors(error),
    })
  }

  return res.status(500).send({
    code: 'INTERNAL_SERVER_ERROR',
    message: 'An unexpected error occurred.',
  })
}
