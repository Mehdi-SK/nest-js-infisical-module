import { InfisicalAuth } from "../types/infisical.types";

export function authIsToken(auth: InfisicalAuth): auth is { token: string } {
  return 'token' in auth;
}

export function authIsClient(auth: InfisicalAuth): auth is { clientId: string; clientSecret: string } {
  return 'clientId' in auth && 'clientSecret' in auth;
}