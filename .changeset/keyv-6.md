---
'@ask-ell/back-end': major
'@ask-ell/keyv': minor
---

Upgraded to Keyv 6 (`keyv`, `@keyv/sqlite` and `@keyv/postgres`), which removes the vulnerable `sqlite3` and `tar` dependencies.

Breaking changes:

- Node.js 22.19 or later and `keyv` 6 are required.
- The stored data format changes and the migration is one-way: back up your databases and stop every process still using Keyv 5 first.
  - SQLite databases are migrated automatically on first connection.
  - Postgres databases must be migrated manually, otherwise existing entries are not found: `npx tsx node_modules/@keyv/postgres/scripts/migrate-v6.ts --uri <uri>` (preview with `--dry-run`).
- `KeyvStoreAdapterFactory` sets the `keyv` namespace on its adapters, so entries written with Keyv 5's default namespace stay readable. If you build a `Keyv` instance without this factory, pass `namespace: 'keyv'` yourself.
- `MoveKeyvDataProgram` also copies the `namespace` and `expires` columns when the origin table has them. The target table must then have them too.
