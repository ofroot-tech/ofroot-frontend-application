jest.mock('@/app/lib/news/store', () => ({
  hasNewsDatabase: jest.fn().mockReturnValue(true),
  loadStoredNews: jest.fn().mockResolvedValue(null),
  acquireNewsRefreshLease: jest.fn().mockResolvedValue('synthetic-owner'),
  saveStoredNews: jest.fn().mockResolvedValue([]),
  releaseNewsRefreshLease: jest.fn().mockResolvedValue(undefined),
  ensureNewsSchema: jest.fn(),
}));

import { NextRequest } from 'next/server';
import { POST, GET } from '@/app/api/news/refresh/route';
import { refreshNews } from '@/app/lib/news';
import { logNewsRefreshOutcome, logNewsStorageFailure } from '@/app/lib/news/diagnostics';
import * as store from '@/app/lib/news/store';
import type { NewsSnapshot } from '@/app/lib/news/types';

const SENSITIVE = 'postgresql://private.example/secret-feed';
const snapshot: NewsSnapshot = {
  articles: [{ id: 'synthetic', sourceId: 'synthetic', title: 'private title', url: SENSITIVE, category: 'ai', kind: 'research', publishedAt: null }],
  sources: [], sourceHealth: [{ sourceId: 'synthetic', status: 'ok', checkedAt: '2026-12-26T06:00:00Z', message: SENSITIVE }],
  checkedAt: '2026-12-26T06:00:00.000Z', lastSuccessfulAt: '2026-12-26T06:00:00Z',
  status: 'partial', refreshState: 'completed', storage: 'postgres', storageMessage: SENSITIVE,
};

describe('Signal refresh diagnostics', () => {
  const originalFetch = global.fetch;
  const originalCronSecret = process.env.CRON_SECRET;
  let warn: jest.SpyInstance;
  let info: jest.SpyInstance;
  beforeEach(() => {
    jest.clearAllMocks();
    global.__ofrootNewsState = undefined;
    global.fetch = jest.fn().mockImplementation(async () => new Response('', { status: 503 }));
    jest.mocked(store.hasNewsDatabase).mockReturnValue(true);
    jest.mocked(store.loadStoredNews).mockResolvedValue(null);
    jest.mocked(store.acquireNewsRefreshLease).mockResolvedValue('synthetic-owner');
    jest.mocked(store.saveStoredNews).mockResolvedValue([]);
    jest.mocked(store.releaseNewsRefreshLease).mockResolvedValue(undefined);
    warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    info = jest.spyOn(console, 'info').mockImplementation(() => undefined);
    process.env.CRON_SECRET = 'synthetic-cron';
  });
  afterEach(() => {
    global.fetch = originalFetch;
    if (originalCronSecret === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = originalCronSecret;
    jest.restoreAllMocks();
  });

  test('storage failures disclose only phase, allowlisted code and fixed category, with per-instance throttling', () => {
    const clock = jest.spyOn(Date, 'now').mockReturnValue(1_800_000_000_000);
    const error = Object.assign(new Error(SENSITIVE), { code: '53300', detail: SENSITIVE, cause: SENSITIVE });
    logNewsStorageFailure('snapshot-read', error);
    logNewsStorageFailure('snapshot-read', error);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenLastCalledWith('[signal.news.storage.failure]', { phase: 'snapshot-read', code: '53300', category: 'capacity' });
    clock.mockReturnValue(1_800_000_300_000);
    logNewsStorageFailure('snapshot-read', error);
    expect(warn).toHaveBeenCalledTimes(2);
    logNewsStorageFailure('lease-release', { code: SENSITIVE, message: SENSITIVE, stack: SENSITIVE });
    expect(warn).toHaveBeenLastCalledWith('[signal.news.storage.failure]', { phase: 'lease-release', code: 'unknown', category: 'unknown' });
    expect(JSON.stringify(warn.mock.calls)).not.toContain(SENSITIVE);
  });

  test('malformed code or throwing getter cannot leak raw content', () => {
    logNewsStorageFailure('snapshot-save', { get code() { throw new Error(SENSITIVE); } });
    expect(warn).toHaveBeenCalledWith('[signal.news.storage.failure]', { phase: 'snapshot-save', code: 'unknown', category: 'unknown' });
    expect(JSON.stringify(warn.mock.calls)).not.toContain(SENSITIVE);
  });

  test('refresh summary contains bounded safe state, canonical timestamp and counts only', () => {
    logNewsRefreshOutcome(snapshot, 200, true);
    expect(info).toHaveBeenCalledWith('[signal.news.refresh.outcome]', {
      httpStatus: 200, persistenceRequired: true, status: 'partial', refreshState: 'completed',
      storage: 'postgres', articleCount: 1, sourceCount: 1, okSourceCount: 1,
      lastSuccessfulAt: '2026-12-26T06:00:00.000Z',
    });
    logNewsRefreshOutcome({ ...snapshot, status: SENSITIVE, refreshState: SENSITIVE, storage: SENSITIVE, lastSuccessfulAt: SENSITIVE } as unknown as NewsSnapshot, 503, true);
    expect(info).toHaveBeenLastCalledWith('[signal.news.refresh.outcome]', expect.objectContaining({
      status: 'unknown', refreshState: 'unknown', storage: 'unknown', lastSuccessfulAt: null,
    }));
    expect(JSON.stringify(info.mock.calls)).not.toContain(SENSITIVE);
    expect(JSON.stringify(info.mock.calls)).not.toContain('private title');
  });

  test('unauthorized refresh emits no diagnostics and makes no storage or feed requests', async () => {
    const response = await GET(new NextRequest('http://localhost/api/news/refresh'));
    expect(response.status).toBe(401);
    expect(store.acquireNewsRefreshLease).not.toHaveBeenCalled();
    expect(global.fetch).not.toHaveBeenCalled();
    expect(info).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
  });

  test('scheduled lease exception still fails closed before any feed request, now with safe storage and outcome evidence', async () => {
    jest.mocked(store.loadStoredNews).mockRejectedValueOnce(Object.assign(new Error(SENSITIVE), { code: 'ECONNRESET' }));
    jest.mocked(store.acquireNewsRefreshLease).mockRejectedValueOnce(Object.assign(new Error(SENSITIVE), { code: '57P03' }));
    const response = await POST(new NextRequest('http://localhost/api/news/refresh', { method: 'POST', headers: { authorization: 'Bearer synthetic-cron' } }));
    expect(response.status).toBe(503);
    expect(global.fetch).not.toHaveBeenCalled();
    expect(store.saveStoredNews).not.toHaveBeenCalled();
    expect(await response.json()).toMatchObject({ status: 'unavailable', refreshState: 'failed', storage: 'memory', articleCount: 0, lastSuccessfulAt: null });
    expect(warn).toHaveBeenCalledWith('[signal.news.storage.failure]', { phase: 'snapshot-read', code: 'ECONNRESET', category: 'connection' });
    expect(warn).toHaveBeenCalledWith('[signal.news.storage.failure]', { phase: 'lease-acquire', code: '57P03', category: 'unavailable' });
    expect(info).toHaveBeenCalledWith('[signal.news.refresh.outcome]', expect.objectContaining({ httpStatus: 503, status: 'unavailable', storage: 'memory', articleCount: 0, okSourceCount: 0, lastSuccessfulAt: null }));
    expect(JSON.stringify([...warn.mock.calls, ...info.mock.calls])).not.toContain(SENSITIVE);
  });

  test('lease overlap keeps existing 202 and never fetches or saves', async () => {
    jest.mocked(store.acquireNewsRefreshLease).mockResolvedValueOnce(null);
    const response = await GET(new NextRequest('http://localhost/api/news/refresh', { headers: { authorization: 'Bearer synthetic-cron' } }));
    expect(response.status).toBe(202);
    expect(global.fetch).not.toHaveBeenCalled();
    expect(store.saveStoredNews).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledWith('[signal.news.refresh.outcome]', expect.objectContaining({ httpStatus: 202, refreshState: 'in_progress' }));
  });

  test('save and release failures retain previous behavior while reporting distinct phases', async () => {
    jest.mocked(store.saveStoredNews).mockRejectedValueOnce(Object.assign(new Error(SENSITIVE), { code: '42501' }));
    jest.mocked(store.releaseNewsRefreshLease).mockRejectedValueOnce(Object.assign(new Error(SENSITIVE), { code: 'ETIMEDOUT' }));
    const result = await refreshNews();
    expect(result.refreshState).toBe('failed');
    expect(result.storage).toBe('memory');
    expect(warn).toHaveBeenCalledWith('[signal.news.storage.failure]', { phase: 'snapshot-save', code: '42501', category: 'authorization' });
    expect(warn).toHaveBeenCalledWith('[signal.news.storage.failure]', { phase: 'lease-release', code: 'ETIMEDOUT', category: 'timeout' });
    expect(JSON.stringify(warn.mock.calls)).not.toContain(SENSITIVE);
  });
});
