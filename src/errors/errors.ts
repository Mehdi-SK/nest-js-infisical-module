export class InfisicalError extends Error {
  constructor(
    message: string,
    public code: string,
    public context?: Record<string, any>,
  ) {
    super(message);
    this.name = 'InfisicalError';
  }
}

// Missing or invalid configuration (projectId, environment, auth type)
export class InfisicalConfigError extends InfisicalError {
  constructor(message: string, context?: Record<string, any>) {
    super(message, 'CONFIG_ERROR', context);
    this.name = 'InfisicalConfigError';
  }
}

// Authentication failed (invalid token, rejected credentials)
export class InfisicalAuthError extends InfisicalError {
  constructor(message: string, context?: Record<string, any>) {
    super(message, 'AUTH_ERROR', context);
    this.name = 'InfisicalAuthError';
  }
}

// Network/HTTP failure (timeout, 5xx, connectivity)
export class InfisicalNetworkError extends InfisicalError {
  constructor(message: string, public statusCode?: number, context?: Record<string, any>) {
    super(message, 'NETWORK_ERROR', context);
    this.name = 'InfisicalNetworkError';
  }
}