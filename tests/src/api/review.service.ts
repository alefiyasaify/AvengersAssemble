import { ApiResult, HttpClient, itemsOf, mustOk } from './http-client';
import { BulkResult, Claim } from './types';

interface SampleAudit {
  id: string;
  claim_id: string;
  status: string;
}

export class ReviewService {
  constructor(private readonly http: HttpClient) {}

  queueRaw(query?: Record<string, string | number | boolean>): Promise<ApiResult<{ items: Claim[] }>> {
    return this.http.get('/api/v1/review-queue', query);
  }

  /** Items carry the version each claim was read at (optimistic locking). */
  bulkApproveRaw(items: Array<{ claim_id: string; expected_version: number }>, comment?: string): Promise<ApiResult<BulkResult>> {
    return this.http.post('/api/v1/review-queue/bulk-approve', { items, comment });
  }

  sampleAuditsRaw(status?: string): Promise<ApiResult<{ items: SampleAudit[] }>> {
    return this.http.get('/api/v1/sample-audits', { limit: 100, ...(status ? { status } : {}) });
  }

<<<<<<< HEAD
  /** Every sample audit with this status, following the cursor (there can be hundreds pending). */
  async sampleAudits(status?: string): Promise<SampleAudit[]> {
    const all: SampleAudit[] = [];
    let cursor: string | undefined;
    do {
      const res = await this.http.get('/api/v1/sample-audits', { limit: 100, ...(status ? { status } : {}), ...(cursor ? { cursor } : {}) });
      all.push(...itemsOf<SampleAudit>(mustOk(res, 'sample audits')));
      cursor = (res.body as { next_cursor?: string | null }).next_cursor ?? undefined;
    } while (cursor && all.length < 5000);
    return all;
  }

  /** Every review-queue row for a filter, following the cursor. */
  async queueAll(query: Record<string, string | number | boolean> = {}): Promise<Claim[]> {
    const all: Claim[] = [];
    let cursor: string | undefined;
    do {
      const res = await this.queueRaw({ ...query, limit: 100, ...(cursor ? { cursor } : {}) });
      all.push(...mustOk(res, 'review queue').items);
      cursor = (res.body as { next_cursor?: string | null }).next_cursor ?? undefined;
    } while (cursor && all.length < 5000);
    return all;
=======
  async sampleAudits(status?: string): Promise<SampleAudit[]> {
    return itemsOf<SampleAudit>(mustOk(await this.sampleAuditsRaw(status), 'sample audits'));
>>>>>>> ece0be1ca3fec62586541ecdf58c2edc6463e77e
  }

  resolveSampleRaw(sampleId: string, result: 'PASSED' | 'FAILED', note?: string): Promise<ApiResult<unknown>> {
    return this.http.post(`/api/v1/sample-audits/${sampleId}/resolve`, { result, note });
  }
}
