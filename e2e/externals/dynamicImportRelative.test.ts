import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from '@rstest/core';
import { runRstestCli } from '../scripts/';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe('dynamic import relative resolution', () => {
  // Pending rspack release that ships the `injectDynamicImportOrigin` option
  // (https://github.com/web-infra-dev/rspack/pull/13849). Without that
  // rewrite, the runtime never receives the source module path and falls
  // back to resolving against the test entry, which is the bug under test.
  // Switch to `it` and bump the rspack devDep once the PR lands.
  it.todo('should resolve template-literal dynamic imports against the source module', async () => {
    const { expectExecSuccess } = await runRstestCli({
      command: 'rstest',
      args: ['run', './fixtures/dynamicImportRelative.test.ts'],
      options: {
        nodeOptions: {
          cwd: __dirname,
        },
      },
    });

    await expectExecSuccess();
  });
});
