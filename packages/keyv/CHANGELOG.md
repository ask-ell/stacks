# @ask-ell/keyv

## 0.1.0

### Minor Changes

- [#32](https://github.com/ask-ell/stacks/pull/32) [`da16510`](https://github.com/ask-ell/stacks/commit/da1651083410c51f31f8af44418e488cdad4ade4) Thanks [@timbitwin](https://github.com/timbitwin)! - Upgraded to Keyv 6 (`keyv`, `@keyv/sqlite` and `@keyv/postgres`), which removes the vulnerable `sqlite3` and `tar` dependencies.

  Breaking changes:

  - Node.js 22.19 or later and `keyv` 6 are required.
  - The stored data format changes and the migration is one-way: back up your databases and stop every process still using Keyv 5 first.
    - SQLite databases are migrated automatically on first connection.
    - Postgres databases must be migrated manually, otherwise existing entries are not found: `npx tsx node_modules/@keyv/postgres/scripts/migrate-v6.ts --uri <uri>` (preview with `--dry-run`).
  - `KeyvStoreAdapterFactory` sets the `keyv` namespace on its adapters, so entries written with Keyv 5's default namespace stay readable. If you build a `Keyv` instance without this factory, pass `namespace: 'keyv'` yourself.
  - `MoveKeyvDataProgram` also copies the `namespace` and `expires` columns when the origin table has them. The target table must then have them too.

## 0.0.6

### Patch Changes

- [`a15edf6`](https://github.com/ask-ell/stacks/commit/a15edf6a2deb914cadfbbaa3f95b45f7986dcec0) Thanks [@timbitwin](https://github.com/timbitwin)! - Forced publish
- Updated dependencies [[`a15edf6`](https://github.com/ask-ell/stacks/commit/a15edf6a2deb914cadfbbaa3f95b45f7986dcec0)]:
  - @ask-ell/core@1.3.10
  - @ask-ell/ddd@0.0.3
  - @ask-ell/hexa@0.0.3

## 0.0.5

### Patch Changes

- [`30e55cd`](https://github.com/ask-ell/stacks/commit/30e55cdc0f24912eec8baa0eecee5cede281cfd8) Thanks [@timbitwin](https://github.com/timbitwin)! - forced publish
- Updated dependencies [[`30e55cd`](https://github.com/ask-ell/stacks/commit/30e55cdc0f24912eec8baa0eecee5cede281cfd8)]:
  - @ask-ell/core@1.3.9
  - @ask-ell/ddd@0.0.2
  - @ask-ell/hexa@0.0.2

## 0.0.4

### Patch Changes

- [`473e25b`](https://github.com/ask-ell/stacks/commit/473e25b399b8ac336dabb5f8c9fda3b1428cabb6) Thanks [@timbitwin](https://github.com/timbitwin)! - Exported `KeyvClient` from the package entry point, since the public `KeyvAggregateRootProvider` and `KeyvAggregateRootRepository` classes extend it and it was previously undocumented.
- Updated dependencies [[`473e25b`](https://github.com/ask-ell/stacks/commit/473e25b399b8ac336dabb5f8c9fda3b1428cabb6)]:
  - @ask-ell/core@1.3.6
