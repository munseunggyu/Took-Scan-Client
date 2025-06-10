export class CustomApiError extends Error {
  error: {
    message: string
    code: number
  }

  constructor(error: { message: string; code: number }) {
    super(error.message)
    this.error = error
    Object.setPrototypeOf(this, CustomApiError.prototype)
  }

  getMessage() {
    return this.error.message
  }

  getCode() {
    return this.error.code
  }

  static isCustomApiError(error: unknown): error is CustomApiError {
    return (
      error instanceof Error &&
      'error' in error &&
      'message' in (error as CustomApiError).error &&
      'code' in (error as CustomApiError).error
    )
  }
}

export function isCustomApiError(error: unknown): error is CustomApiError {
  return CustomApiError.isCustomApiError(error)
}
