/// <reference types="vite/client" />

interface ImportMetaEnv {
    // Client-side variables (must have VITE_ prefix)
    readonly VITE_IMS_BASE_URL: string;
    readonly VITE_APP_NAME: string;
    readonly VITE_TSA_BASE_URL: string;
    readonly VITE_THIRD_PARTY_BASE_URL: string;
    readonly VITE_IMS_AUTH_SERVICE_BASE_URL: string;

    // Add other variables here...
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
