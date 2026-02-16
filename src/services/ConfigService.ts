import appConfig from '../config/appConfig.json';

interface ApiConfig {
    appBaseUrl: string;
    mcpaisBaseUrl: string;
    timeout: number;
}

interface AppConfig {
    mode: string;
    api: ApiConfig;
}

class ConfigService {
    private config: AppConfig;

    constructor() {
        this.config = appConfig as AppConfig;
    }

    get appBaseUrl(): string {
        return this.config.api.appBaseUrl;
    }

    get mcpaisBaseUrl(): string {
        return this.config.api.mcpaisBaseUrl;
    }

    get mode(): string {
        return this.config.mode;
    }

    get timeout(): number {
        return this.config.api.timeout;
    }

    public get(key: keyof AppConfig): any {
        return this.config[key];
    }
}

export const configService = new ConfigService();
