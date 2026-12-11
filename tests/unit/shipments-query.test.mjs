import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SHIPMENT_QUERY_PARAMS,
  encodeRouteValue,
  filterAndSortShipments,
  getRouteOptions,
  parseShipmentQueryParams,
  validateReturnTo,
} from '../../src/features/shipments/queries/list-shipments.ts';

const items = [
  { id: 's2', reference: 'RLY-200', productLabel: 'Vaccine', route: { origin: 'Berlin', destination: 'Rome' }, status: 'DELIVERED', vehicleReference: 'VH-2', estimatedArrivalAt: '2026-12-11T10:00:00.000Z' },
  { id: 's1', reference: 'RLY-100', productLabel: 'Insulin', route: { origin: 'Amsterdam', destination: 'Paris' }, status: 'IN_TRANSIT', vehicleReference: 'VH-1', estimatedArrivalAt: '2026-12-11T08:00:00.000Z' },
  { id: 's3', reference: 'RLY-150', productLabel: 'Plasma', route: { origin: 'Amsterdam', destination: 'Paris' }, status: 'PLANNED', vehicleReference: 'VH-3', estimatedArrivalAt: '2026-12-11T08:00:00.000Z' },
];

describe('parseShipmentQueryParams', () => {
  it('uses defaults and trims q', () => {
    const p = parseShipmentQueryParams(new URLSearchParams('q=%20Insulin%20&status=BAD&sort=BAD&order=BAD'));
    assert.deepEqual(p, { ...DEFAULT_SHIPMENT_QUERY_PARAMS, q: 'Insulin' });
  });
  it('uses first value behavior and validates route when provided', () => {
    const params = new URLSearchParams([['status', 'IN_TRANSIT'], ['status', 'DELIVERED'], ['route', 'Amsterdam|Paris']]);
    const valid = new Set(['Amsterdam|Paris']);
    const p = parseShipmentQueryParams(params, valid);
    assert.equal(p.status, 'IN_TRANSIT');
    assert.equal(p.route, 'Amsterdam|Paris');
    assert.equal(parseShipmentQueryParams(new URLSearchParams('route=Nope|Nope'), valid).route, '');
  });
});

describe('filterAndSortShipments', () => {
  it('filters by case-insensitive search across supported fields', () => {
    const byRef = filterAndSortShipments(items, { ...DEFAULT_SHIPMENT_QUERY_PARAMS, q: 'rly-100' });
    assert.deepEqual(byRef.map((s) => s.id), ['s1']);
    const byRoute = filterAndSortShipments(items, { ...DEFAULT_SHIPMENT_QUERY_PARAMS, q: 'rome' });
    assert.deepEqual(byRoute.map((s) => s.id), ['s2']);
  });
  it('filters by status and route', () => {
    const out = filterAndSortShipments(items, { ...DEFAULT_SHIPMENT_QUERY_PARAMS, status: 'IN_TRANSIT', route: encodeRouteValue(items[1].route) });
    assert.deepEqual(out.map((s) => s.id), ['s1']);
  });
  it('sorts by eta asc with reference tie-break and does not mutate input', () => {
    const snapshot = items.map((s) => s.id);
    const out = filterAndSortShipments(items, { ...DEFAULT_SHIPMENT_QUERY_PARAMS, sort: 'eta', order: 'asc' });
    assert.deepEqual(out.map((s) => s.id), ['s1', 's3', 's2']);
    assert.deepEqual(items.map((s) => s.id), snapshot);
  });
  it('sorts by status desc but keeps eta/reference tie-breaks ascending', () => {
    const out = filterAndSortShipments(items, { ...DEFAULT_SHIPMENT_QUERY_PARAMS, sort: 'status', order: 'desc' });
    assert.deepEqual(out.map((s) => s.status), ['DELIVERED', 'IN_TRANSIT', 'PLANNED']);
  });
});

describe('getRouteOptions/validateReturnTo', () => {
  it('returns unique sorted route options', () => {
    const opts = getRouteOptions(items);
    assert.deepEqual(opts.map((o) => o.value), ['Amsterdam|Paris', 'Berlin|Rome']);
  });
  it('allows safe internal returnTo and preserves known params while dropping unknown/duplicate', () => {
    assert.equal(validateReturnTo('/shipments?status=IN_TRANSIT&q=abc&unknown=1&status=DELIVERED'), '/shipments?status=IN_TRANSIT&q=abc');
  });
  it('rejects unsafe or malformed returnTo', () => {
    for (const bad of [undefined, null, '', ['a'], 'https://evil.com', '//evil.com', '/shipments/abc', '/shipments%ZZ', '/incidents?q=1']) {
      assert.equal(validateReturnTo(bad), '/shipments');
    }
  });
});
