import Keyv from 'keyv';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { KeyvStoreAdapterFactory } from './keyv.store.adapter.factory';
import { TMP_FOLDER_PATH } from '../tmp';

jest.mock('../tmp', () => ({
  TMP_FOLDER_PATH: mkdtempSync(join(tmpdir(), 'keyv-store-adapter-factory-')),
  createTmpFolder: jest.fn(),
}));

const DATABASE_FILE_PATH = join(TMP_FOLDER_PATH, 'database.sqlite');

describe('KeyvStoreAdapterFactory', () => {
  let keyv: Keyv;

  afterEach(async () => {
    await keyv.disconnect();
    rmSync(DATABASE_FILE_PATH, { force: true });
  });

  afterAll(() => rmSync(TMP_FOLDER_PATH, { recursive: true, force: true }));

  it('persists entries in the local SQLite database', async () => {
    const factory = new KeyvStoreAdapterFactory();
    keyv = new Keyv({ store: factory.create() });
    await keyv.set('id', { title: 'new' });
    await keyv.disconnect();

    keyv = new Keyv({ store: factory.create() });
    expect(await keyv.get('id')).toEqual({ title: 'new' });
  });

  it('keeps entries written with Keyv 5 readable', async () => {
    const database = new DatabaseSync(DATABASE_FILE_PATH);
    database.exec(
      'CREATE TABLE keyv(key VARCHAR(255) PRIMARY KEY, value TEXT)'
    );
    database
      .prepare('INSERT INTO keyv (key, value) VALUES (?, ?)')
      .run('keyv:id', JSON.stringify({ value: { title: 'old' } }));
    database.close();

    keyv = new Keyv({ store: new KeyvStoreAdapterFactory().create() });

    expect(await keyv.get('id')).toEqual({ title: 'old' });
    const entries: unknown[] = [];
    for await (const entry of keyv.iterator()) {
      entries.push(entry);
    }
    expect(entries).toEqual([['id', { title: 'old' }]]);
  });
});
