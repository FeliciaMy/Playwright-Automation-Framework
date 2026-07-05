import { clerk, clerkSetup, setupClerkTestingToken } from '@clerk/testing/playwright';
import type { Browser, Page } from '@playwright/test';
import * as fs from 'fs';
import { clerkFrontendApi, clerkPublishableKey } from '../../config/clerk';
import { baseUrl } from '../../config/credentials';

let clerkInitialized = false;

const PLACEHOLDER_PATTERNS = [
  /your_secret/i,
  /paste/i,
  /example/i,
  /replace_me/i,
  /xxx/i,
];

function normalizeEnvKey(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().replace(/^['"]|['"]$/g, '');
  return trimmed || undefined;
}

function validateClerkSecretKey(secretKey: string | undefined): string | null {
  if (!secretKey) return null;

  if (secretKey.startsWith('pk_')) {
    throw new Error(
      '[clerk] CLERK_SECRET_KEY looks like a publishable key (pk_*). ' +
        'Use the Secret key (sk_test_...) from Clerk Dashboard → API keys.'
    );
  }

  if (!secretKey.startsWith('sk_test_')) {
    console.warn(
      '[clerk] CLERK_SECRET_KEY should start with sk_test_ for this test suite. ' +
        'Falling back to UI sign-in.'
    );
    return null;
  }

  if (PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(secretKey))) {
    console.warn(
      '[clerk] CLERK_SECRET_KEY is still a placeholder (e.g. sk_test_paste_...). ' +
        'Copy the real Secret key from Clerk Dashboard → good-platypus-11 → API keys. ' +
        'Falling back to UI sign-in for now.'
    );
    return null;
  }

  // Real Clerk secret keys are much longer than example placeholders.
  if (secretKey.length < 40) {
    console.warn(
      '[clerk] CLERK_SECRET_KEY looks too short to be valid. ' +
        'Falling back to UI sign-in.'
    );
    return null;
  }

  return secretKey;
}

function getClerkCredentials(): { secretKey: string | null; testingToken: string | null } {
  const secretKey = validateClerkSecretKey(normalizeEnvKey(process.env.CLERK_SECRET_KEY));
  const testingToken = normalizeEnvKey(process.env.CLERK_TESTING_TOKEN) ?? null;
  return { secretKey, testingToken };
}

export function hasClerkApiAuth(): boolean {
  const { secretKey, testingToken } = getClerkCredentials();
  return !!(secretKey || testingToken);
}

export async function ensureClerkSetup(): Promise<void> {
  if (clerkInitialized) {
    return;
  }

  const { secretKey, testingToken } = getClerkCredentials();

  if (!secretKey && !testingToken) {
    console.warn(
      '[clerk] No valid CLERK_SECRET_KEY or CLERK_TESTING_TOKEN. ' +
        'Headless sign-in may stall on "Loading...".'
    );
    return;
  }

  try {
    await clerkSetup({
      publishableKey: clerkPublishableKey,
      frontendApiUrl: clerkFrontendApi,
      secretKey: secretKey ?? undefined,
    });
    clerkInitialized = true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(
      `[clerk] clerkSetup failed (${message}). Falling back to UI sign-in. ` +
        'Check that CLERK_SECRET_KEY in .env.test matches good-platypus-11 in the Clerk dashboard.'
    );
  }
}

export async function applyClerkTestingToken(page: Page): Promise<void> {
  const { secretKey, testingToken } = getClerkCredentials();
  if (!secretKey && !testingToken) {
    return;
  }

  await ensureClerkSetup();
  if (!clerkInitialized) {
    return;
  }

  await setupClerkTestingToken({ page });
}

export async function signInTestUser(
  page: Page,
  email: string,
  password: string
): Promise<boolean> {
  const { secretKey } = getClerkCredentials();
  if (!secretKey) {
    return false;
  }

  await ensureClerkSetup();
  if (!clerkInitialized) {
    return false;
  }

  await applyClerkTestingToken(page);
  await page.goto(`${baseUrl}/sign-in`, { waitUntil: 'domcontentloaded' });
  await clerk.signIn({
    page,
    signInParams: {
      strategy: 'password',
      identifier: email,
      password,
    },
  });
  return true;
}

export async function isAuthStateValid(
  browser: Browser,
  authFile: string,
  maxAgeMs = 4 * 60 * 1000
): Promise<boolean> {
  if (!fs.existsSync(authFile)) {
    return false;
  }

  const ageMs = Date.now() - fs.statSync(authFile).mtimeMs;
  if (ageMs > maxAgeMs) {
    return false;
  }

  const context = await browser.newContext({ storageState: authFile });
  const page = await context.newPage();

  try {
    await page.goto(`${baseUrl}/dashboard`, {
      waitUntil: 'domcontentloaded',
      timeout: 60_000,
    });
    return await page
      .getByRole('button', { name: 'New Project' })
      .isVisible({ timeout: 20_000 })
      .catch(() => false);
  } finally {
    await page.close();
    await context.close();
  }
}
