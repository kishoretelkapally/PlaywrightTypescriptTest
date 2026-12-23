import { test as base, expect } from '@playwright/test';
import { rahulUser } from '../../config/test-data';

type RahulAuthResponse = {
  token: string;
  userId: string;
  firstName?: unknown;
  lastName?: unknown;
  userEmail?: unknown;
};

function isRahulAuthResponse(value: unknown): value is RahulAuthResponse {
  return typeof value === 'object'
    && value !== null
    && 'token' in value
    && typeof value.token === 'string'
    && 'userId' in value
    && typeof value.userId === 'string';
}

export const test = base.extend({
  page: async ({ page, request }, use) => {
    if (!rahulUser.email || !rahulUser.password) {
      throw new Error('Set RAHUL_EMAIL and RAHUL_PASSWORD in your .env file.');
    }

    const response = await request.post('/api/ecom/auth/login', {
      data: {
        userEmail: rahulUser.email,
        userPassword: rahulUser.password
      }
    });

    if (!response.ok()) {
      throw new Error(`Rahul API authentication failed with HTTP ${response.status()}.`);
    }

    const body: unknown = await response.json();
    if (!isRahulAuthResponse(body)) {
      throw new Error('Rahul API authentication response did not contain a token and userId.');
    }

    const authState: Record<string, string> = {
      token: body.token,
      userId: body.userId
    };

    for (const key of ['firstName', 'lastName', 'userEmail'] as const) {
      const value = body[key];
      if (typeof value === 'string') {
        authState[key] = value;
      }
    }

    await page.addInitScript((state) => {
      for (const [key, value] of Object.entries(state)) {
        localStorage.setItem(key, value);
      }
    }, authState);

    await use(page);
  }
});

export { expect };
