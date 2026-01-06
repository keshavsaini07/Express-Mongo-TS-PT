// Generic success response
export interface SuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

// Generic error response
export interface ErrorResponse {
  success: false;
  error: {
    message: string;
  };
}

// Success response builder
export const successResponse = <T>(
  data: T,
  message = "Request successful"
): SuccessResponse<T> => ({
  success: true,
  message,
  data,
});

// Error response builder (optional, mainly for middleware)
export const errorResponse = (message: string): ErrorResponse => ({
  success: false,
  error: {
    message,
  },
});
