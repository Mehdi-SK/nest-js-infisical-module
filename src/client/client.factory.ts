import { InfisicalSDK } from "@infisical/sdk";
import { InfisicalAuthError, InfisicalError } from "../errors/errors";
import { InfisicalAuth } from "../types/infisical.types";
import { authIsClient, authIsToken } from "../helpers/helpers";

export class ClientFactory {
  private infisicalClient: InfisicalSDK;

  private authenticateClient(auth: InfisicalAuth): void {
    try {
      if (authIsToken(auth)) {
        this.infisicalClient.auth().accessToken(auth.token.trim());
        return;
      }

      if (authIsClient(auth)) {
        this.infisicalClient.auth().universalAuth.login({
          clientId: auth.clientId.trim(),
          clientSecret: auth.clientSecret.trim(),
        });
        return;
      }
    } catch (err) {
      if (err instanceof InfisicalError) {
        throw new InfisicalAuthError("Failed to authenticate with Infisical", {
          originalError: err,
        });
      } else {
        throw new InfisicalAuthError("Failed to authenticate with Infisical");
      }
    }
  }

  constructor(auth: InfisicalAuth, baseUrl?: string) {
    try {
      this.infisicalClient = new InfisicalSDK({
        siteUrl: baseUrl,
      });
      this.authenticateClient(auth);
    } catch (err) {
      throw new InfisicalError(
        `Failed to initialize Infisical client with baseUrl: ${baseUrl}`,
      );
    }
  }

  getClient(): InfisicalSDK {
    return this.infisicalClient;
  }
}
