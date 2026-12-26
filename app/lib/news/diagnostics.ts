import type { NewsSnapshot } from './types';

type StoragePhase = 'snapshot-read' | 'lease-acquire' | 'snapshot-save' | 'lease-release';
const SAFE_CODES = {
  ECONNREFUSED: 'connection',
  ECONNRESET: 'connection',
  ENOTFOUND: 'connection',
  EAI_AGAIN: 'connection',
  ETIMEDOUT: 'timeout',
  '57014': 'timeout',
  '55P03': 'timeout',
  '53300': 'capacity',
  '53400': 'capacity',
  '53100': 'capacity',
  '53200': 'capacity',
  '57P01': 'unavailable',
  '57P02': 'unavailable',
  '57P03': 'unavailable',
  '42501': 'authorization',
  '28P01': 'authorization',
  '28000': 'authorization',
  '42P01': 'schema',
  '3D000': 'schema',
  XX000: 'internal',
} as const;

const lastStorageLogAt = new Map<string, number>();
const STORAGE_LOG_INTERVAL_MS = 5 * 60_000;

function safeErrorCode(error: unknown): keyof typeof SAFE_CODES | 'unknown' {
  // Do not serialize an Error, message, stack, cause, SQL, or connection URL.
  // Even an arbitrary error.code string may contain private data.
  if (typeof error !== 'object' || error === null) return 'unknown';
  try {
    const code = (error as { code?: unknown }).code;
    if (typeof code === 'string' && Object.prototype.hasOwnProperty.call(SAFE_CODES, code)) return code as keyof typeof SAFE_CODES;
  } catch { /* A nonstandard exception can have a throwing accessor. */ }
  return 'unknown';
}

/** Per warm instance, log at most once per phase/code every five minutes. */
export function logNewsStorageFailure(phase: StoragePhase, error: unknown): void {
  const code = safeErrorCode(error);
  const key = phase + ':' + code;
  const now = Date.now();
  const previous = lastStorageLogAt.get(key);
  if (previous !== undefined && now - previous < STORAGE_LOG_INTERVAL_MS) return;
  lastStorageLogAt.set(key, now);
  console.warn('[signal.news.storage.failure]', { phase, code, category: code === 'unknown' ? 'unknown' : SAFE_CODES[code] });
}

function safeTimestamp(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const time = Date.parse(value);
  return Number.isFinite(time) ? new Date(time).toISOString() : null;
}

/** Emit a bounded summary from the protected scheduled route; never log feed URLs or article data. */
export function logNewsRefreshOutcome(snapshot: NewsSnapshot, httpStatus: 200 | 202 | 503, persistenceRequired: boolean): void {
  const status = ['live', 'partial', 'stale', 'unavailable'].includes(snapshot.status) ? snapshot.status : 'unknown';
  const refreshState = ['completed', 'in_progress', 'failed'].includes(snapshot.refreshState ?? '') ? snapshot.refreshState : 'unknown';
  const storage = snapshot.storage === 'postgres' || snapshot.storage === 'memory' ? snapshot.storage : 'unknown';
  console.info('[signal.news.refresh.outcome]', {
    httpStatus,
    persistenceRequired,
    status,
    refreshState,
    storage,
    articleCount: snapshot.articles.length,
    sourceCount: snapshot.sourceHealth.length,
    okSourceCount: snapshot.sourceHealth.filter(health => health.status === 'ok').length,
    lastSuccessfulAt: safeTimestamp(snapshot.lastSuccessfulAt),
  });
}
