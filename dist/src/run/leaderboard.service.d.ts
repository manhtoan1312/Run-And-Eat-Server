import { PrismaService } from '../prisma/prisma.service';
export declare enum LeaderboardPeriod {
    DAILY = "daily",
    WEEKLY = "weekly",
    MONTHLY = "monthly",
    ALL_TIME = "all-time"
}
export declare enum LeaderboardCategory {
    DISTANCE = "totalDistanceMeters",
    DURATION = "totalDurationSeconds",
    CALORIES = "totalCaloriesBurned",
    RUNS = "totalRuns"
}
export declare class LeaderboardService {
    private prisma;
    constructor(prisma: PrismaService);
    getLeaderboard(period: LeaderboardPeriod, category: LeaderboardCategory, limit?: number): Promise<any[]>;
    getUserRank(userId: string, period: LeaderboardPeriod, category: LeaderboardCategory): Promise<{
        rank: string;
        userId: string;
        fullName: any;
        avatar: any;
        totalDistanceMeters: number;
        totalRuns: number;
        totalCaloriesBurned: number;
        totalDurationSeconds: number;
    }>;
    private getDateFilter;
}
