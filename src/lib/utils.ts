import { clsx, type ClassValue } from 'clsx';
import { jwtDecode } from 'jwt-decode';
import { twMerge } from 'tailwind-merge';
import { IDecodedToken } from '@/types/base';

export function cn(...inputs: Array<ClassValue>) {
    return twMerge(clsx(inputs));
}

export function decodeToken(token: string): IDecodedToken | null {
    try {
        return jwtDecode<IDecodedToken>(token);
    } catch (error) {
        console.error('Failed to decode token:', error);
        return null;
    }
}
