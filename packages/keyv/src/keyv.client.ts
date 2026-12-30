import Keyv from 'keyv';

export class KeyvClient<RowData> {
  constructor(protected instance: Keyv<RowData>) {}

  protected async *getAllDataGenerator(): AsyncGenerator<RowData> {
    for await (const [, value] of this.instance.iterator()) {
      yield value;
    }
  }
}
