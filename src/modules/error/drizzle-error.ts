// Format any Drizzle/PG error into a readable message
export function formatDrizzleError(err: any): {
  code: string
  message: string
} {
  if (!err || typeof err !== 'object') {
    return {
      code: 'UNKNOWN_ERROR',
      message: 'An unknown database error occurred.',
    }
  }

  const pgError = extractOriginalPgError(err)

  const code = pgError?.code
  const detail = pgError?.detail ?? ''
  const constraint = pgError?.constraint ?? ''
  const column = pgError?.column ?? ''
  const rawMsg = pgError?.message ?? ''

  switch (code) {
    case '23505': // unique_violation
      return {
        code: 'UNIQUE_VIOLATION',
        message: `Duplicate value error: ${parseConstraint(constraint) || detail || 'a unique field already exists.'}`,
      }

    case '23503': // foreign_key_violation
      return {
        code: 'FOREIGN_KEY_VIOLATION',
        message: `Foreign key violation: ${parseConstraint(constraint) || detail || 'referenced record not found.'}`,
      }

    case '23502': // not_null_violation
      return {
        code: 'NOT_NULL_VIOLATION',
        message: `Missing required field: ${column || parseColumnFromMessage(rawMsg) || 'a required field was missing.'}`,
      }

    case '22P02': // invalid_text_representation
      return {
        code: 'INVALID_TEXT_REPRESENTATION',
        message: `Invalid data format: ${detail || 'Check input types and formats.'}`,
      }

    default:
      return {
        code: 'UNKNOWN_ERROR',
        message: `Database error${code ? ` [${code}]` : ''}: ${stripQuery(rawMsg) || 'Unexpected database error.'}`,
      }
  }
}

// Extracts underlying PG error from Drizzle's wrapped error
function extractOriginalPgError(err: any): any {
  if (err?.cause && typeof err.cause === 'object') return err.cause
  return err
}

// Dynamically parse constraint name into human-readable message
function parseConstraint(constraint: string): string {
  if (!constraint) return 'A database constraint was violated.'

  const fieldMatch = constraint.match(/_(\w+?)(?:_key|_idx|_fkey)?$/)
  const field = fieldMatch?.[1]
  const prettyField = field ? toTitleCase(field.replace(/_/g, ' ')) : null

  if (constraint.includes('_key'))
    return `${prettyField ?? constraint} must be unique.`
  if (constraint.includes('_fkey'))
    return `${prettyField ?? constraint} must reference a valid record.`

  return `Constraint violation on ${prettyField ?? constraint}.`
}

// Converts snake_case to Title Case
function toTitleCase(str: string): string {
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

// Parses column name from a NOT NULL violation message
function parseColumnFromMessage(msg: string): string | null {
  const match = msg.match(/null value in column "(.*?)"/)
  return match ? (match[1] ?? null) : null
}

// Clean up noisy raw SQL messages
function stripQuery(msg: string): string {
  if (!msg) return ''
  return (
    msg
      .split('\n')[0]
      ?.replace(/^Failed query:\s*/, '')
      .trim() ?? ''
  )
}
