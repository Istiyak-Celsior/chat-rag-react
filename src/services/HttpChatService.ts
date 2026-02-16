import { ApiManager } from "./ApiManager";
import { configService } from "./ConfigService";

export class HttpChatService extends ApiManager {
    constructor() {
        super(configService.mcpaisBaseUrl);
    }

    public async uploadFile(file: File, config: any): Promise<any> {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('config', JSON.stringify(config));

        return this.postFormData('config/upload-file', formData); // Assuming endpoint is /upload
    }
}

export const httpChatService = new HttpChatService();