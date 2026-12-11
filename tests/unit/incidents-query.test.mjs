import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ALLOWED_INCIDENT_TRANSITIONS,
  DEFAULT_INCIDENT_QUERY_PARAMS,
  filterAndSortIncidents,
  getSlaPresentation,
  isAllowedIncidentTransition,
  parseIncidentQueryParams,
  validateIncidentReturnTo,
} from '../../src/features/incidents/queries/list-incidents.ts';

const items = [
  { id: 'i1', organizationId: 'o', shipmentId: 'shp_1', reference: 'INC-1001', type: 'DELAY', severity: 'HIGH', status: 'OPEN', summary: 'Delay at border', triggerEventId: null, ownerId: null, dueAt: '2026-12-11T10:00:00.000Z', createdAt: '2026-12-11T01:00:00.000Z', updatedAt: '2026-12-11T01:00:00.000Z', resolvedAt: null },
  { id: 'i2', organizationId: 'o', shipmentId: null, reference: 'INC-1002', type: 'VEHICLE_ISSUE', severity: 'CRITICAL', status: 'ACKNOWLEDGED', summary: 'Vehicle issue', triggerEventId: null, ownerId: 'usr_1', dueAt: null, createdAt: '2026-12-11T02:00:00.000Z', updatedAt: '2026-12-11T02:00:00.000Z', resolvedAt: null },
  { id: 'i3', organizationId: 'o', shipmentId: 'shp_2', reference: 'INC-1003', type: 'DELAY', severity: 'HIGH', status: 'RESOLVED', summary: 'Delay resolved', triggerEventId: null, ownerId: 'usr_2', dueAt: '2026-12-11T14:00:00.000Z', createdAt: '2026-12-11T01:00:00.000Z', updatedAt: '2026-12-11T03:00:00.000Z', resolvedAt: '2026-12-11T03:00:00.000Z' },
];

describe('parseIncidentQueryParams', () => {
  it('normalizes invalid values to defaults', () => {
    const p = parseIncidentQueryParams(new URLSearchParams('q=%20delay%20&severity=NO&status=NO&sort=NO&order=NO'));
    assert.deepEqual(p, { ...DEFAULT_INCIDENT_QUERY_PARAMS, q: 'delay' });
  });
  it('keeps first value semantics and valid filters', () => {
    const p = parseIncidentQueryParams(new URLSearchParams([['severity', 'HIGH'], ['severity', 'LOW'], ['status', 'OPEN'], ['type', 'delay']]));
    assert.equal(p.severity, 'HIGH');
    assert.equal(p.status, 'OPEN');
    assert.equal(p.type, 'delay');
  });
});

describe('filterAndSortIncidents', () => {
  it('filters by severity/status/type/search across supported fields', () => {
    const out = filterAndSortIncidents(items, { ...DEFAULT_INCIDENT_QUERY_PARAMS, severity: 'HIGH', status: 'OPEN', type: 'delay', q: 'border' });
    assert.deepEqual(out.map((i) => i.id), ['i1']);
  });
  it('sorts by dueAt asc with nulls last and reference tie-break', () => {
    const out = filterAndSortIncidents(items, { ...DEFAULT_INCIDENT_QUERY_PARAMS, sort: 'dueAt', order: 'asc' });
    assert.deepEqual(out.map((i) => i.id), ['i1', 'i3', 'i2']);
  });
  it('sorts by severity desc (primary reversed) but keeps createdAt/reference tie-breaks ascending', () => {
    const out = filterAndSortIncidents(items, { ...DEFAULT_INCIDENT_QUERY_PARAMS, sort: 'severity', order: 'desc' });
    assert.deepEqual(out.map((i) => i.id), ['i1', 'i3', 'i2']);
  });
});

describe('SLA and transitions', () => {
  it('computes SLA against fixed synthetic snapshot', () => {
    assert.deepEqual(getSlaPresentation(null), { label: 'No SLA', tone: 'neutral' });
    assert.deepEqual(getSlaPresentation('2026-12-11T10:00:00.000Z'), { label: 'Overdue', tone: 'critical' });
    assert.equal(getSlaPresentation('2026-12-11T14:00:00.000Z').tone, 'neutral');
  });
  it('enforces allowed transition matrix including terminal/approval rules', () => {
    assert.deepEqual(ALLOWED_INCIDENT_TRANSITIONS.OPEN, ['ACKNOWLEDGED', 'INVESTIGATING']);
    assert.deepEqual(ALLOWED_INCIDENT_TRANSITIONS.PENDING_APPROVAL, ['INVESTIGATING']);
    assert.deepEqual(ALLOWED_INCIDENT_TRANSITIONS.CLOSED, []);
    assert.equal(isAllowedIncidentTransition('RESOLVED', 'CLOSED'), true);
    assert.equal(isAllowedIncidentTransition('RESOLVED', 'OPEN'), false);
    assert.equal(isAllowedIncidentTransition('CLOSED', 'OPEN'), false);
  });
});

describe('validateIncidentReturnTo', () => {
  it('accepts safe incident list URLs and preserves known params first-occurrence wins', () => {
    assert.equal(validateIncidentReturnTo('/incidents?status=OPEN&type=DELAY&status=RESOLVED&foo=1'), '/incidents?status=OPEN&type=DELAY');
  });
  it('rejects unsafe or malformed values', () => {
    for (const bad of [undefined, '', '//evil.com', 'https://evil.com', '/shipments', '/incidents/abc']) {
      assert.equal(validateIncidentReturnTo(bad), '/incidents');
    }
  });
});
