const config = {
    // Built-in Vite boolean flags for environment detection
    isDevelopment: import.meta.env.DEV,
    isProduction: import.meta.env.PROD,
    // Use VITE_ prefix for variables needed in the browser
    apiBaseUrl: import.meta.env.VITE_IMS_BASE_URL,
    appName: import.meta.env.VITE_APP_NAME,
    // Add other configuration values here
    httpTimeout: 1000 * 60 * 3,
    idleTimeout: 1000 * 60 * 3,
    promptBeforeIdleTimeout: 1000 * 60 * 1,
};

export default config;
