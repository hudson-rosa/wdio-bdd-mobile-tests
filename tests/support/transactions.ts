import { env } from './env';

/** Creates a test transaction that sends a push. Ask developers for this endpoint. */
export async function triggerTransaction(): Promise<void> {
  const response = await fetch(env('TRANSACTION_API_URL'), { method: 'POST' });
  if (!response.ok) throw new Error(`Trigger failed: HTTP ${response.status}`);
}
