import { ClaimsService } from './claims.service';
import { ApiResult, HttpClient, itemsOf, mustOk } from './http-client';
import { Claim, DecisionAction, InboxItem } from './types';

export class ApprovalsService {
  constructor(
    private readonly http: HttpClient,
    private readonly claims: ClaimsService,
  ) {}

<<<<<<< HEAD
  /** Every item in the inbox, following the cursor (a busy approver has far more than one page). */
  async inbox(): Promise<InboxItem[]> {
    const all: InboxItem[] = [];
    let cursor: string | undefined;
    do {
      const res = await this.http.get('/api/v1/approvals/inbox', { limit: 100, ...(cursor ? { cursor } : {}) });
      all.push(...itemsOf<InboxItem>(mustOk(res, 'inbox')));
      cursor = (res.body as { next_cursor?: string | null }).next_cursor ?? undefined;
    } while (cursor && all.length < 3000);
    return all;
=======
  async inbox(): Promise<InboxItem[]> {
    return itemsOf<InboxItem>(mustOk(await this.http.get('/api/v1/approvals/inbox', { limit: 100 }), 'inbox'));
>>>>>>> ece0be1ca3fec62586541ecdf58c2edc6463e77e
  }

  async inboxClaimIds(): Promise<string[]> {
    return (await this.inbox()).map((i) => i.id);
  }

  /** Acts on a specific step id (use for negative and race tests). */
  actRaw(stepId: string, action: DecisionAction, body: { comment?: string; expected_version: number }): Promise<ApiResult<Claim>> {
    return this.http.post(`/api/v1/approvals/${stepId}/${action}`, body);
  }

  /** Acts on the claim's open step as the logged-in user and returns the updated claim. */
  async decide(claimId: string, action: DecisionAction, comment?: string): Promise<Claim> {
    const res = await this.decideRaw(claimId, action, comment);
    mustOk(res, `${action} claim ${claimId}`);
    return this.claims.get(claimId);
  }

  async decideRaw(claimId: string, action: DecisionAction, comment?: string): Promise<ApiResult<Claim>> {
    const claim = await this.claims.get(claimId);
    if (!claim.current_step) throw new Error(`claim ${claim.claim_no} has no open step (status ${claim.status})`);
    return this.actRaw(claim.current_step.id, action, { comment, expected_version: claim.version });
  }

  reassignRaw(stepId: string, assigneeId: string): Promise<ApiResult<unknown>> {
    return this.http.post(`/api/v1/approvals/${stepId}/reassign`, { assignee_id: assigneeId });
  }
}
