// src/funcs/encrypt.ts
import crypto from 'node:crypto';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

const salt = process.env.ENCRYPTION_SALT!;
const secret = process.env.ENCRYPTION_SECRET!;
const iterations = parseInt(process.env.ENCRYPTION_ITERATIONS || '65536');

// Internal encryption logic (will only run on the server)
const encryptData = (data: string) => {
    const key = crypto.pbkdf2Sync(
        secret,
        Buffer.from(salt, 'utf8'),
        iterations,
        32, // 256 bits
        'sha256',
    );

    // 12-byte IV (96 bits) — REQUIRED for GCM
    const iv = crypto.randomBytes(12);

    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

    const encrypted = Buffer.concat([cipher.update(data, 'utf8'), cipher.final()]);

    // 128-bit auth tag
    const authTag = cipher.getAuthTag();

    // Java layout: IV || ciphertext || tag
    const payload = Buffer.concat([iv, encrypted, authTag]);

    return payload.toString('base64');
};

// Exported Server Function
export const encryptFormData = createServerFn()
    .inputValidator((data: { email: string; password: string }) => data)
    .handler(({ data }) => {
        return {
            email: encryptData(data.email),
            password: encryptData(data.password),
        };
    });

export const encryptFormData2 = createServerFn({ method: 'POST' })
    .inputValidator(
        z.object({
            email: z.string(),
            password: z.string(),
        }),
    )
    .handler(({ data }) => {
        return {
            email: encryptData(data.email),
            password: encryptData(data.password),
        };
    });
