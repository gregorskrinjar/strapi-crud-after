export type ApiErrorPayload = {
  status?: number;
  message: string;
  errors?: string[];
};

export class ApiError extends Error {
  status: number;
  errors: string[];

  constructor({ status = 400, message, errors = [] }: ApiErrorPayload) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

export const successResponse = (data: unknown) => ({
  success: true,
  data,
});

export const errorResponse = (message: string, errors: string[] = []) => ({
  success: false,
  message,
  errors,
});

export const handleControllerError = (ctx: any, error: any) => {
  const status = error?.status || 500;
  const message = error?.message || 'Unexpected API error.';
  const errors = Array.isArray(error?.errors) ? error.errors : [message];

  ctx.status = status;
  ctx.body = errorResponse(message, errors);
};
