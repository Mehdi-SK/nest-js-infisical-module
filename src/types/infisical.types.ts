import { DotenvConfigOptions } from 'dotenv';

export interface InfisicalTokenAuth {
  token: string;
}

export interface InfisicalClientAuth {
  /**
   * The client ID. See https://infisical.com/docs/documentation/platform/identities/overview
   */
  clientId: string;
  /**
   * The client secret. See https://infisical.com/docs/documentation/platform/identities/overview
   */
  clientSecret: string;
}

export type InfisicalAuth = InfisicalTokenAuth | InfisicalClientAuth;

export interface InfisicalOptions {
  /**
   * The base URL for the Infisical service.
   */
  baseUrl?: string;

  /**
   * Authentication options. Can be either a token for token-based authentication
   * or clientId and clientSecret for client-based authentication.
   */
  auth: InfisicalAuth;

  /**
   * The project identifier in Infisical. 
   */
  projectId: string;

  /**
   * The environment to load (e.g., development, production).
   */
  environment: string;

  /**
   * Optional configuration for dotenv, or false to disable it.
   */
  dotenv?: DotenvConfigOptions | false;

  /**
   * Optional boolean to indicate if existing values should be overridden.
   */
  override?: boolean;

  /**
   * Optional boolean to indicate if the process should fail fast on errors.
   */
  failFast?: boolean;

  /**
   * Optional boolean to enable debug mode.
   */
  debug?: boolean;
}

export interface InfisicalSecretItem {
  id: string;
  environment: string;
  type: string;
  secretKey: string;
  secretValue: string;
  createdAt: string;
  updatedAt: string;
}