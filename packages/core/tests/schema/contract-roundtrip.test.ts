import { expect, test } from 'vitest';
import { fromJSON, toJSON } from '../../src/schema/serialize';
import { resolveObject } from '../../src/schema/resolveObject';
import { CURRENT_SCHEMA_VERSION } from '../../src/schema/types';

// Synthetic document using only features present in each source version.
for (const version of [1, 2, 3, 4, 5, 6, 7]) {
  test(`v${version} → edit → save → reopen preserves request and effective response`, () => {
    const page = { name: 'page', required: true, type: { kind: 'integer' } };
    const id = { name: 'id', required: true, type: { kind: 'string' } };
    const base = { kind: 'object', fields: [id] };
    const source = {
      schemaVersion: version,
      info: { name: 'before' },
      types: version < 3 ? { User: base } : {
        Base: base, User: { kind: 'object', extends: ['Base'], fields: [] },
      },
      environments: { default: { variables: [] } },
      activeEnvironment: 'default', auth: { type: 'none' }, useProxyDefault: false,
      endpoints: [{
        id: 'list', method: 'GET', path: '/users', pathParams: [],
        ...(version < 7 ? { queryParams: [page], headers: [] }
          : { queryParams: { kind: 'object', fields: [page] } }),
        requestBody: null, responses: [{ status: 200, type: { kind: 'ref', ref: 'User' } }],
        auth: 'inherit', useProxy: 'inherit',
      }],
    };
    const original = JSON.stringify(source);
    const spec = fromJSON(source);
    expect(JSON.stringify(source)).toBe(original);
    spec.info.name = 'after';
    const saved = toJSON(spec);
    const reopened = fromJSON(JSON.parse(saved));
    expect(reopened.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    expect(reopened.info.name).toBe('after');
    expect(reopened.endpoints[0]).toMatchObject({
      method: 'GET', path: '/users',
      queryParams: { kind: 'object', fields: [page] },
      responses: [{ status: 200, type: { kind: 'ref', ref: 'User' } }],
    });
    expect(resolveObject(reopened, 'User').fields).toEqual([id]);
    if (version >= 3) expect(reopened.types.User).toMatchObject({ extends: ['Base'], fields: [] });
    expect(toJSON(reopened)).toBe(saved);
  });
}
