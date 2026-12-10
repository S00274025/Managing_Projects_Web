import { describe, expect, it } from 'vitest';
import { isTokenExpired } from './auth.service';

function makeToken(payload: object): string {
  const base64Url = (value: object) =>
    btoa(JSON.stringify(value)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${base64Url({ alg: 'HS256', typ: 'JWT' })}.${base64Url(payload)}.signature`;
}

const nowInSeconds = () => Math.floor(Date.now() / 1000);

describe('isTokenExpired', () => {
  it('returns false for a token that expires in the future', () => {
    expect(isTokenExpired(makeToken({ exp: nowInSeconds() + 3600 }))).toBe(false);
  });

  it('returns true for a token that has already expired', () => {
    expect(isTokenExpired(makeToken({ exp: nowInSeconds() - 10 }))).toBe(true);
  });

  it('returns true for a token without an exp field', () => {
    expect(isTokenExpired(makeToken({ userId: 'abc' }))).toBe(true);
  });

  it('returns true for something that is not a JWT', () => {
    expect(isTokenExpired('not-a-token')).toBe(true);
  });
});
