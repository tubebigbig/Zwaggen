import { expect, test } from 'vitest';
import JSZip from 'jszip';
import { buildExportBundle } from '../../src/exporters/bundle';
import { emptySpec } from '@zwaggen/core';
import { fromOpenApi } from '../../src/importers/openapi';
import { toOpenApi } from '../../src/exporters/openapi';

test('always includes canonical JSON', async () => {
  const blob = await buildExportBundle(emptySpec('My'), { openapi: { format: 'json' } });
  const zip = await JSZip.loadAsync(blob);
  expect(zip.file('spec.zwag')).not.toBeNull();
  expect(zip.file('openapi.json')).not.toBeNull();
});

test('supports all formats', async () => {
  const blob = await buildExportBundle(emptySpec('My'), { openapi: { format: 'yaml' }, jsonschema: {}, markdown: true });
  const zip = await JSZip.loadAsync(blob);
  expect(zip.file('spec.zwag')).not.toBeNull();
  expect(zip.file('openapi.yaml')).not.toBeNull();
  expect(zip.file('schemas.json')).not.toBeNull();
  // Markdown is now always folder-split — no full-spec api.md, and the
  // emptySpec() fixture has no endpoints so no per-endpoint files are written.
  expect(zip.file('api.md')).toBeNull();
});

test('types + endpoints with folders round-trip through OpenAPI', () => {
  const original = emptySpec('Round');
  original.types['auth/User'] = { kind: 'object', fields: [
    { name: 'id', required: true, type: { kind: 'string' } },
  ]};
  original.types['auth/admin/Session'] = { kind: 'object', fields: [
    { name: 'user', required: true, type: { kind: 'ref', ref: 'auth/User' } },
  ]};
  original.types['Order'] = { kind: 'object', fields: [] };
  original.endpoints.push({
    id: 'a', method: 'GET', path: '/me', folder: 'auth',
    pathParams: [],
    requestBody: null,
    responses: [{ status: 200, type: { kind: 'ref', ref: 'auth/User' } }],
    auth: 'inherit', useProxy: 'inherit',
  });

  const doc = toOpenApi(original);
  const { spec: reimported, warnings } = fromOpenApi(doc);
  expect(warnings).toEqual([]);

  expect(reimported.types['auth/User']).toBeDefined();
  expect(reimported.types['auth/admin/Session']).toBeDefined();
  expect(reimported.types['Order']).toBeDefined();

  // structural equality on types (order of keys is irrelevant for deep-equal)
  expect(reimported.types['auth/admin/Session']).toEqual(original.types['auth/admin/Session']);

  const ep = reimported.endpoints[0]!;
  expect(ep.folder).toBe('auth');
  expect(ep.responses[0]!.type).toEqual({ kind: 'ref', ref: 'auth/User' });
});

test('extends round-trips through OpenAPI', () => {
  const original = emptySpec('RoundExt');
  original.types['Base'] = { kind: 'object', fields: [{ name: 'id', required: true, type: { kind: 'string' } }] };
  original.types['User'] = {
    kind: 'object',
    extends: ['Base'],
    fields: [{ name: 'name', required: true, type: { kind: 'string' } }],
  };
  const doc = toOpenApi(original);
  const { spec: reimported, warnings } = fromOpenApi(doc);
  expect(warnings).toEqual([]);
  const user = reimported.types['User']! as { kind: 'object'; extends?: string[]; fields: Array<{ name: string }> };
  expect(user.extends).toEqual(['Base']);
  expect(user.fields.map((f) => f.name)).toEqual(['name']);
});

test.each([false, true])('redacts secret values throughout the ZIP (splitByFolder=%s)', async (splitByFolder) => {
  const spec = emptySpec('Share');
  const secret = 'synthetic-token-123';
  spec.environments.other = { variables: [] };
  for (const env of Object.values(spec.environments)) {
    env.variables.push(
      { name: 'TOKEN', value: secret, secret: true },
      { name: 'REGION', value: 'local', secret: false },
    );
  }
  const original = JSON.stringify(spec);
  const zip = await JSZip.loadAsync(await buildExportBundle(spec, {
    openapi: { format: 'json', splitByFolder },
    jsonschema: { splitByFolder },
    markdown: true,
  }));
  for (const file of Object.values(zip.files)) {
    if (!file.dir) expect(await file.async('string')).not.toContain(secret);
  }
  const saved = JSON.parse(await zip.file('spec.zwag')!.async('string'));
  for (const key of Object.keys(spec.environments)) {
    expect(saved.environments[key].variables).toEqual([
      { name: 'TOKEN', value: '', secret: true },
      { name: 'REGION', value: 'local', secret: false },
    ]);
  }
  expect(JSON.stringify(spec)).toBe(original);
});
