import { argon2id, argon2Verify } from "hash-wasm";
import { randomBytes } from "node:crypto";

const SALT_BYTES = 16;

/** Argon2id (hash-wasm / WASM) — portable across Node versions and OS/arch without native bcrypt builds. */
export async function hashPassword(plain: string): Promise<string> {
  const salt = randomBytes(SALT_BYTES);
  return argon2id({
    password: plain,
    salt,
    parallelism: 1,
    iterations: 3,
    memorySize: 19456,
    hashLength: 32,
    outputType: "encoded",
  });
}

export async function verifyPassword(plain: string, encodedHash: string): Promise<boolean> {
  return argon2Verify({ password: plain, hash: encodedHash });
}
