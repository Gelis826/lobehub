import { generateKeyPairSync, randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const meta = { alg: 'RS256', kid: randomBytes(8).toString('hex'), use: 'sig' };
const jwks = key => JSON.stringify({ keys: [{ ...key.export({ format: 'jwk' }), ...meta }] });
const env = {
  APP_URL: 'http://localhost:3210',
  S3_ENDPOINT: 'http://localhost:9000',
  AGENT_GATEWAY_URL: 'http://localhost:8787',
  KEY_VAULTS_SECRET: randomBytes(32).toString('base64'),
  AUTH_SECRET: randomBytes(32).toString('base64'),
  GATEWAY_SERVICE_TOKEN: randomBytes(32).toString('hex'),
  JWKS_KEY: jwks(privateKey),
  JWKS_PUBLIC_KEY: jwks(publicKey),
  LOBE_DB_NAME: 'lobechat',
  POSTGRES_PASSWORD: randomBytes(24).toString('hex'),
  RUSTFS_ACCESS_KEY: 'lobeadmin',
  RUSTFS_SECRET_KEY: randomBytes(20).toString('hex'),
  RUSTFS_LOBE_BUCKET: 'lobe',
};
writeFileSync('.env', Object.entries(env).map(([k,v]) => k + "='" + v + "'\n").join(''),
  { flag: 'wx', mode: 0o600 });
console.log('Created .env. Back it up privately before deployment.');
