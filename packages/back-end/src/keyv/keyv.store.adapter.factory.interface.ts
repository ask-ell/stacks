import { KeyvStorageAdapter } from 'keyv';

export type CreateKeyvStoreAdapterOptions = {
  postgresUri?: string;
};

export interface IKeyvStoreAdapterFactory {
  create(options?: CreateKeyvStoreAdapterOptions): KeyvStorageAdapter;
}
