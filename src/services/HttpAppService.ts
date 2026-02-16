import { ApiManager } from "./ApiManager";
import { configService } from "./ConfigService";

export class HttpAppService extends ApiManager {
    constructor() {
        super(configService.appBaseUrl);
    }
}

export const httpAppService = new HttpAppService();