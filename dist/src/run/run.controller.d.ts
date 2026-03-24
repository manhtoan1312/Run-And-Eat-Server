import { RunService } from './run.service';
import { StartRunDto } from './dto/start-run.dto';
import { FinishRunDto } from './dto/finish-run.dto';
import { AddPointsDto } from './dto/add-points.dto';
import { LeaderboardService, LeaderboardPeriod, LeaderboardCategory } from './leaderboard.service';
export declare class RunController {
    private readonly runService;
    private readonly leaderboardService;
    constructor(runService: RunService, leaderboardService: LeaderboardService);
    getLeaderboard(period?: LeaderboardPeriod, category?: LeaderboardCategory, limit?: string): Promise<any[]>;
    getMyRank(userId: string, period?: LeaderboardPeriod, category?: LeaderboardCategory): Promise<{
        rank: string;
        userId: string;
        fullName: any;
        avatar: any;
        totalDistanceMeters: number;
        totalRuns: number;
        totalCaloriesBurned: number;
        totalDurationSeconds: number;
    }>;
    getCurrentSession(userId: string): Promise<{
        _count: {
            points: number;
        };
    } & {
        id: string;
        userId: string;
        status: import(".prisma/client").$Enums.SessionStatus;
        startedAt: Date;
        endedAt: Date | null;
        durationSeconds: number;
        distanceMeters: number;
        avgPace: string | null;
        avgSpeedKmh: number | null;
        caloriesBurned: number | null;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getStats(userId: string): Promise<{
        id: string;
        userId: string;
        totalDistanceMeters: number;
        totalDurationSeconds: number;
        totalCaloriesBurned: number;
        totalRuns: number;
        updatedAt: Date;
    } | {
        userId: string;
        totalDistanceMeters: number;
        totalDurationSeconds: number;
        totalCaloriesBurned: number;
        totalRuns: number;
    }>;
    getAll(userId: string, page: string, limit: string): Promise<{
        items: {
            id: string;
            userId: string;
            status: import(".prisma/client").$Enums.SessionStatus;
            startedAt: Date;
            endedAt: Date | null;
            durationSeconds: number;
            distanceMeters: number;
            avgPace: string | null;
            avgSpeedKmh: number | null;
            caloriesBurned: number | null;
            note: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getOne(userId: string, sessionId: string): Promise<{
        id: string;
        userId: string;
        status: import(".prisma/client").$Enums.SessionStatus;
        startedAt: Date;
        endedAt: Date | null;
        durationSeconds: number;
        distanceMeters: number;
        avgPace: string | null;
        avgSpeedKmh: number | null;
        caloriesBurned: number | null;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getPoints(userId: string, sessionId: string): Promise<{
        id: string;
        runSessionId: string;
        lat: number;
        lng: number;
        altitude: number | null;
        accuracy: number | null;
        speed: number | null;
        heading: number | null;
        recordedAt: Date;
    }[]>;
    startSession(userId: string, dto: StartRunDto): Promise<{
        id: string;
        userId: string;
        status: import(".prisma/client").$Enums.SessionStatus;
        startedAt: Date;
        endedAt: Date | null;
        durationSeconds: number;
        distanceMeters: number;
        avgPace: string | null;
        avgSpeedKmh: number | null;
        caloriesBurned: number | null;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    pauseSession(userId: string): Promise<{
        id: string;
        userId: string;
        status: import(".prisma/client").$Enums.SessionStatus;
        startedAt: Date;
        endedAt: Date | null;
        durationSeconds: number;
        distanceMeters: number;
        avgPace: string | null;
        avgSpeedKmh: number | null;
        caloriesBurned: number | null;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    resumeSession(userId: string): Promise<{
        id: string;
        userId: string;
        status: import(".prisma/client").$Enums.SessionStatus;
        startedAt: Date;
        endedAt: Date | null;
        durationSeconds: number;
        distanceMeters: number;
        avgPace: string | null;
        avgSpeedKmh: number | null;
        caloriesBurned: number | null;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    finishSession(userId: string, sessionId: string, dto: FinishRunDto): Promise<{
        id: string;
        userId: string;
        status: import(".prisma/client").$Enums.SessionStatus;
        startedAt: Date;
        endedAt: Date | null;
        durationSeconds: number;
        distanceMeters: number;
        avgPace: string | null;
        avgSpeedKmh: number | null;
        caloriesBurned: number | null;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    addPoints(userId: string, sessionId: string, dto: AddPointsDto): Promise<{
        id: string;
        userId: string;
        status: import(".prisma/client").$Enums.SessionStatus;
        startedAt: Date;
        endedAt: Date | null;
        durationSeconds: number;
        distanceMeters: number;
        avgPace: string | null;
        avgSpeedKmh: number | null;
        caloriesBurned: number | null;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    cancelSession(userId: string): Promise<{
        id: string;
        userId: string;
        status: import(".prisma/client").$Enums.SessionStatus;
        startedAt: Date;
        endedAt: Date | null;
        durationSeconds: number;
        distanceMeters: number;
        avgPace: string | null;
        avgSpeedKmh: number | null;
        caloriesBurned: number | null;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
