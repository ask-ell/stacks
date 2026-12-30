import { KeyvStorageAdapter } from 'keyv';
import KeyvSqlite from '@keyv/sqlite';
import KeyvPostgres from '@keyv/postgres';
import { ILogger } from '@ask-ell/core';
import { NestLogger } from '@ask-ell/nest';
import { join } from 'node:path';

import { createTmpFolder, TMP_FOLDER_PATH } from '../tmp';
import {
  CreateKeyvStoreAdapterOptions,
  IKeyvStoreAdapterFactory,
} from './keyv.store.adapter.factory.interface';

/**
 * Keyv 5 stored entries under this namespace when none was set, Keyv 6 does not.
 * Setting it on the adapter keeps entries written with Keyv 5 readable.
 */
const DEFAULT_NAMESPACE = 'keyv';

export class KeyvStoreAdapterFactory implements IKeyvStoreAdapterFactory {
  private logger: ILogger = NestLogger.fromClass(KeyvStoreAdapterFactory);

  create(options?: CreateKeyvStoreAdapterOptions): KeyvStorageAdapter {
    const adapter: KeyvStorageAdapter = this.getKeyvStoreAdapter(options);
    adapter.namespace = DEFAULT_NAMESPACE;
    this.logger.log(
      `Connected to database with adapter "${adapter.constructor.name}"`
    );
    return adapter;
  }

  private getKeyvStoreAdapter(
    options?: CreateKeyvStoreAdapterOptions
  ): KeyvStorageAdapter {
    const { postgresUri } = options ?? { postgresUri: null };
    if (postgresUri) {
      return new KeyvPostgres({
        uri: postgresUri,
      });
    }

    createTmpFolder(this.logger);
    const localDatabaseFilePath: string = join(
      TMP_FOLDER_PATH,
      'database.sqlite'
    );
    return new KeyvSqlite(localDatabaseFilePath);
  }
}
