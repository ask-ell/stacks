import { isThrottlingSkipped } from './throttling';

describe(isThrottlingSkipped, (): void => {
  const initialNodeEnvironment: string | undefined = process.env['NODE_ENV'];

  afterEach((): void => {
    process.env['NODE_ENV'] = initialNodeEnvironment;
  });

  it.each(['development', 'test'])(
    'Should skip the throttling when NODE_ENV is %s',
    (nodeEnvironment: string): void => {
      process.env['NODE_ENV'] = nodeEnvironment;

      expect(isThrottlingSkipped()).toBe(true);
    }
  );

  it.each(['production', ''])(
    'Should throttle when NODE_ENV is "%s"',
    (nodeEnvironment: string): void => {
      process.env['NODE_ENV'] = nodeEnvironment;

      expect(isThrottlingSkipped()).toBe(false);
    }
  );

  it('Should throttle when NODE_ENV is not set', (): void => {
    delete process.env['NODE_ENV'];

    expect(isThrottlingSkipped()).toBe(false);
  });
});
