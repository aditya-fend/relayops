import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ALLOWED_INCIDENT_TRANSITIONS, isAllowedIncidentTransition } from '../../src/features/incidents/queries/list-incidents.ts';

const ALL = ['OPEN','ACKNOWLEDGED','INVESTIGATING','PENDING_APPROVAL','RESOLVED','CLOSED'];

function applyTransition(state, next, now) {
  if (!isAllowedIncidentTransition(state.status, next)) throw new Error('invalid');
  let resolvedAt = state.resolvedAt;
  if (next === 'RESOLVED') resolvedAt = now;
  else if (state.status === 'RESOLVED' && next === 'INVESTIGATING') resolvedAt = null;
  else if (state.status === 'RESOLVED' && next === 'CLOSED') resolvedAt = state.resolvedAt;
  return { status: next, resolvedAt, updatedAt: now };
}

describe('incident workflow transition rules', () => {
  it('matches the approved matrix for every from/to pair', () => {
    for (const from of ALL) {
      for (const to of ALL) {
        const expected = ALLOWED_INCIDENT_TRANSITIONS[from].includes(to);
        assert.equal(isAllowedIncidentTransition(from, to), expected, `${from}->${to}`);
      }
    }
  });
  it('applies timestamp rules for resolved transitions', () => {
    const now = '2026-12-11T12:00:00.000Z';
    const resolved = applyTransition({ status: 'INVESTIGATING', resolvedAt: null, updatedAt: 'old' }, 'RESOLVED', now);
    assert.deepEqual(resolved, { status: 'RESOLVED', resolvedAt: now, updatedAt: now });
    const reopened = applyTransition(resolved, 'INVESTIGATING', '2026-12-11T12:05:00.000Z');
    assert.equal(reopened.resolvedAt, null);
    const closed = applyTransition(applyTransition({ status:'INVESTIGATING', resolvedAt:null, updatedAt:'old'}, 'RESOLVED', now), 'CLOSED', '2026-12-11T12:10:00.000Z');
    assert.equal(closed.resolvedAt, now);
    assert.equal(closed.updatedAt, '2026-12-11T12:10:00.000Z');
  });
  it('rejects terminal/invalid transitions', () => {
    assert.throws(() => applyTransition({ status:'CLOSED', resolvedAt:'x', updatedAt:'old' }, 'OPEN', 'now'));
    assert.throws(() => applyTransition({ status:'OPEN', resolvedAt:null, updatedAt:'old' }, 'CLOSED', 'now'));
  });
});
