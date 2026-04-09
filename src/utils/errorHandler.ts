export class apiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "apiError";
    this.statusCode = statusCode;
  }
}

export class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NetworkError";
  }
}

export function handleError(error: unknown): void {
  if (error instanceof apiError) {
    console.error(`[apiError ${error.statusCode}] ${error.message}`);
  } else if (error instanceof NetworkError) {
    console.error(`[NetworkError] ${error.message}`);
  } else if (error instanceof Error) {
    console.error(`[Error] ${error.message}`);
  } else {
    console.error("[Unknown Error] An unexpected error occurred.");
  }
}