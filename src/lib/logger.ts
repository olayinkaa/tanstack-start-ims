import { createIsomorphicFn } from '@tanstack/react-start';
import { LogLevel } from '@/types/base';

export const logger = createIsomorphicFn()
    .server((level: LogLevel, message: string, data?: any) => {
        const timestamp = new Date().toISOString();

        if (process.env.NODE_ENV === 'development') {
            // Development: Detailed console logging
            console[level](`[${timestamp}] [${level.toUpperCase()}]`, message, data);
        } else {
            // Production: Structured JSON logging
            console.log(
                JSON.stringify({
                    timestamp,
                    level,
                    message,
                    data,
                    service: 'firs-e-invoicing-web',
                    environment: process.env.NODE_ENV,
                }),
            );
        }
    })
    .client((level: LogLevel, message: string, data?: any) => {
        if (process.env.NODE_ENV === 'development') {
            console[level](`[CLIENT] [${level.toUpperCase()}]`, message, data);
        } else {
            // Production: Send to analytics service
            // analytics.track('client_log', { level, message, data })
        }
    });
