import { HistoryService } from './history.service';
export declare class HistoryController {
    private readonly historyService;
    constructor(historyService: HistoryService);
    getHistory(userId: string, startDate?: string, endDate?: string, type?: string): Promise<any[]>;
}
