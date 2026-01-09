export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export type ChildrenProps = {
    children: React.ReactNode;
};

export interface IDecodedToken {
    user_email: string;
    user_name: string;
    'allowed-origins': ['*'];
    roles: Array<string>;
    iss: string;
    last_name: string;
    typ: 'Bearer';
    lastLoginDate: number;
    authorities: Array<string>;
    client_id: string;
    is_admin: null;
    aud: ['MERCHANT-AUTH-SERVICE'];
    user_id: string;
    azp: string;
    scope: Array<string>;
    name: string;
    passwordReset: null;
    exp: number;
    first_name: string;
    jti: string;
    username: string;
}

export interface AuthResponse {
    status: 200;
    message: 'Successfully processed';
    data: {
        access_token: string;
        expires_in: number;
        refresh_expires_in: number;
        token_type: 'bearer';
        id_token: null;
        'not-before-policy': 0;
        session_state: null;
        scope: 'read write trust';
        refresh_token: string;
    };
}

export interface IApiResponse<T> {
    status?: string;
    message: string;
    data: {
        page: number;
        size: number;
        total_elements: number;
        total_pages: number;
        last: boolean;
        first: boolean;
        content: Array<T>;
    };
}
