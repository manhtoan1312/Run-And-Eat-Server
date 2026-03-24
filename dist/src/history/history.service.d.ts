import { PrismaService } from '../prisma/prisma.service';
export declare class HistoryService {
    private prisma;
    constructor(prisma: PrismaService);
    getHistory(userId: string, query: {
        startDate?: string;
        endDate?: string;
        type?: string;
    }): Promise<any[]>;
}
