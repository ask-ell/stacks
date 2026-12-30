# @ask-ell/back-end

## 2.0.0

### Major Changes

- [#32](https://github.com/ask-ell/stacks/pull/32) [`da16510`](https://github.com/ask-ell/stacks/commit/da1651083410c51f31f8af44418e488cdad4ade4) Thanks [@timbitwin](https://github.com/timbitwin)! - Upgraded to Keyv 6 (`keyv`, `@keyv/sqlite` and `@keyv/postgres`), which removes the vulnerable `sqlite3` and `tar` dependencies.

  Breaking changes:

  - Node.js 22.19 or later and `keyv` 6 are required.
  - The stored data format changes and the migration is one-way: back up your databases and stop every process still using Keyv 5 first.
    - SQLite databases are migrated automatically on first connection.
    - Postgres databases must be migrated manually, otherwise existing entries are not found: `npx tsx node_modules/@keyv/postgres/scripts/migrate-v6.ts --uri <uri>` (preview with `--dry-run`).
  - `KeyvStoreAdapterFactory` sets the `keyv` namespace on its adapters, so entries written with Keyv 5's default namespace stay readable. If you build a `Keyv` instance without this factory, pass `namespace: 'keyv'` yourself.
  - `MoveKeyvDataProgram` also copies the `namespace` and `expires` columns when the origin table has them. The target table must then have them too.

## 1.2.0

### Minor Changes

- [#30](https://github.com/ask-ell/stacks/pull/30) [`b3b36cd`](https://github.com/ask-ell/stacks/commit/b3b36cdfdf4da6f50825c4ace92e5cb85f5bf943) Thanks [@timbitwin](https://github.com/timbitwin)! - The routes are no longer throttled when NODE_ENV is development or test.

## 1.1.2

### Patch Changes

- [`c428197`](https://github.com/ask-ell/stacks/commit/c428197641ccfbe47880f9d1d1a86658f7951c4d) Thanks [@timbitwin](https://github.com/timbitwin)! - back-end application factory addons parameter optional

## 1.1.1

### Patch Changes

- [`661bd1c`](https://github.com/ask-ell/stacks/commit/661bd1c1f970f8e94f2fed6a24f0c94511f96206) Thanks [@timbitwin](https://github.com/timbitwin)! - `UpdateDependenciesVersionsProgram` now runs all its logic inside `execute` instead of at module load or construction, writes each package file to `dist/packages/<id>/package.json` instead of overwriting the root `package.json`, and no longer loses `this` when filtering blacklisted packages.

## 1.1.0

### Minor Changes

- [`960967d`](https://github.com/ask-ell/stacks/commit/960967d0c267cd6214da5dfa5792be543f1464c8) Thanks [@timbitwin](https://github.com/timbitwin)! - core module auto-imported in dynamic module factory

## 1.0.0

### Major Changes

- [`efd4b29`](https://github.com/ask-ell/stacks/commit/efd4b2958eaa6c597db05fc7e18a5c6b18530431) Thanks [@timbitwin](https://github.com/timbitwin)! - CoreModule created instead of ApplicationBase class

## 0.2.6

### Patch Changes

- [`a15edf6`](https://github.com/ask-ell/stacks/commit/a15edf6a2deb914cadfbbaa3f95b45f7986dcec0) Thanks [@timbitwin](https://github.com/timbitwin)! - Forced publish
- Updated dependencies [[`a15edf6`](https://github.com/ask-ell/stacks/commit/a15edf6a2deb914cadfbbaa3f95b45f7986dcec0)]:
  - @ask-ell/core@1.3.10
  - @ask-ell/nest@0.0.17
  - @ask-ell/node@0.1.3

## 0.2.5

### Patch Changes

- [`30e55cd`](https://github.com/ask-ell/stacks/commit/30e55cdc0f24912eec8baa0eecee5cede281cfd8) Thanks [@timbitwin](https://github.com/timbitwin)! - forced publish
- Updated dependencies [[`30e55cd`](https://github.com/ask-ell/stacks/commit/30e55cdc0f24912eec8baa0eecee5cede281cfd8)]:
  - @ask-ell/core@1.3.9
  - @ask-ell/nest@0.0.16
  - @ask-ell/node@0.1.2

## 0.2.4

### Patch Changes

- [#20](https://github.com/ask-ell/stacks/pull/20) [`6eb9d13`](https://github.com/ask-ell/stacks/commit/6eb9d13e6473a022eb1377d3ca688811379e0376) Thanks [@timbitwin](https://github.com/timbitwin)! - script renamed to program
- Updated dependencies [[`6eb9d13`](https://github.com/ask-ell/stacks/commit/6eb9d13e6473a022eb1377d3ca688811379e0376)]:
  - @ask-ell/node@0.0.6

## 0.2.3

### Patch Changes

- [`473e25b`](https://github.com/ask-ell/stacks/commit/473e25b399b8ac336dabb5f8c9fda3b1428cabb6) Thanks [@timbitwin](https://github.com/timbitwin)! - Exported `CreateKeyvStoreAdapterOptions`, `ErrorInterceptorProps`, `NestApplicationFactoryParams`, and the `update-dependencies-versions` script types so they resolve correctly in generated documentation. Also wired up the `http`, `add-ons`, `filters`, `interceptors`, and `modules` barrels that were left disconnected from the package entry point after the last refactor, so the public API is fully reachable and documented from `index.ts`.
- Updated dependencies [[`473e25b`](https://github.com/ask-ell/stacks/commit/473e25b399b8ac336dabb5f8c9fda3b1428cabb6), [`473e25b`](https://github.com/ask-ell/stacks/commit/473e25b399b8ac336dabb5f8c9fda3b1428cabb6), [`473e25b`](https://github.com/ask-ell/stacks/commit/473e25b399b8ac336dabb5f8c9fda3b1428cabb6)]:
  - @ask-ell/core@1.3.6
  - @ask-ell/nest@0.0.15
  - @ask-ell/node@0.0.5
