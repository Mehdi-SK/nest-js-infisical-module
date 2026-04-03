import { InfisicalAuth } from "../types/infisical.types";
import { ClientFactory } from "./client.factory";
import { InfisicalSDK } from "@infisical/sdk";
export class ClientService {
  private client: InfisicalSDK;
  private env: string;
  private projectId: string;
  constructor(
    auth: InfisicalAuth,
    environment: string,
    projectId: string,
    baseUrl?: string,
  ) {
    this.client = new ClientFactory(auth, baseUrl).getClient();
    this.env = environment;
    this.projectId = projectId;
  }

  getSecrets() {
    return this.client.secrets().listSecrets({
      environment: this.env,
      projectId: this.projectId,
    });
  }
}
