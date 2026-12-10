import { getEnvConfig } from '../config/envManager';

export class AuthManager {
  private static cachedToken: string | null = null;

  static getToken(): string {
    if (!this.cachedToken) {
      this.cachedToken = getEnvConfig().authToken;
    }
    return this.cachedToken;
  }
}