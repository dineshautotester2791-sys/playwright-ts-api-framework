import { test as base, request, APIRequestContext } from '@playwright/test';
import { getEnvConfig } from '../config/envManager';
import { AuthManager } from '../utils/authManager';

type ApiFixtures = {
  apiContext: APIRequestContext;
};

export const test = base.extend<ApiFixtures>({
  apiContext: async ({}, use) => {
    const config = getEnvConfig();
    const context = await request.newContext({
      baseURL: config.baseURL,
      timeout: config.timeout,
      extraHTTPHeaders: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AuthManager.getToken()}`,
      },
    });
    await use(context);
    await context.dispose();
  },
});

export { expect } from '@playwright/test';