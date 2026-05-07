import { expect, it } from '@rstest/core';

it('should test json file correctly', async () => {
  const jsonPath = './test.json';
  // will external and load json file in runtime
  const json = await import(jsonPath);
  // will bundle json file during build
  const jsonA = await import('./test.json');

  // The two namespaces have the same semantic fields, but different shells:
  // - runtime path returns Node's native JSON Module Namespace (no
  //   `__esModule`, no `Symbol.toStringTag`)
  // - bundled path returns webpack's emulated namespace (with `__esModule`
  //   and `Symbol.toStringTag = 'Module'`)
  // Compare fields, not the wrapper.
  expect(json.value).toBe(123);
  expect(jsonA.value).toBe(123);
  expect(json.default).toEqual(jsonA.default);
});
