// src/start.ts
import { createStart } from '@tanstack/react-start';
// import { requestLogger } from './lib/middleware';

export const startInstance = createStart(() => {
    return {
        // requestMiddleware: [requestLogger],
    };
});
