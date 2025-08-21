import { z, type ZodError } from 'zod'

export function formatZodErrors(error: ZodError) {
  const flattenError = z.flattenError(error)

  return flattenError.fieldErrors
}
