import { useQuery } from '@tanstack/react-query';
import type { Question } from '../types/questionnaire';
import { httpAppService } from '../services/HttpAppService';

export const useQuestions = () => {
    return useQuery<Question[]>({
        queryKey: ['questions'],
        queryFn: async () => {
            const response: any = await httpAppService.get<Question[]>("questionaries/start");
            return response.ResponseBody;
        }
    });
};
