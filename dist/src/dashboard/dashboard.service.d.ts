import { PrismaService } from '../prisma/prisma.service';
export declare class DashboardService {
    private prisma;
    constructor(prisma: PrismaService);
    getSummary(userId: string): Promise<{
        today: {
            caloriesIn: number;
            caloriesOut: number;
            netCalories: number;
            totalDistance: number;
            goalCalories: number;
            calorieDeviation: number;
        };
        weekly: {
            totalCaloriesIn: number;
            totalCaloriesOut: number;
            totalDistance: number;
            goalWeeklyDistance: number;
        };
        dailyHistory: any[];
    }>;
}
