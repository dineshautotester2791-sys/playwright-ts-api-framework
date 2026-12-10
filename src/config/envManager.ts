import { qaEnv } from './qa.env';
import { devEnv } from './dev.env';

export function getEnvConfig() {
  const env = (process.env.TEST_ENV || 'qa').toLowerCase();
  return env === 'dev' ? devEnv : qaEnv;
}