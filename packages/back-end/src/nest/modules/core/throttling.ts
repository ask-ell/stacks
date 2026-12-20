import { getNodeEnvironmentVariable } from '@ask-ell/core';

/** The modes where the routes are not throttled: local runs and tests send many requests in a short time. */
const UNTHROTTLED_NODE_ENVIRONMENTS: ReadonlyArray<string> = [
  'development',
  'test',
];

/** Read on each request, so that NODE_ENV can be set after the module is loaded. */
export const isThrottlingSkipped = (): boolean =>
  UNTHROTTLED_NODE_ENVIRONMENTS.includes(getNodeEnvironmentVariable() ?? '');
