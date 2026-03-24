import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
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
