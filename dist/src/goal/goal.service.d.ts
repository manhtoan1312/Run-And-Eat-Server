import { PrismaService } from '../prisma/prisma.service';
import { UpdateGoalDto } from './dto/update-goal.dto';
export declare class GoalService {
    private prisma;
    constructor(prisma: PrismaService);
    findOne(userId: string): Promise<{
        id: string;
        userId: string;
        dailyCalorieTarget: number | null;
        weeklyRunningTargetKm: number | null;
        targetWeightKg: number | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    upsert(userId: string, dto: UpdateGoalDto): Promise<{
        id: string;
        userId: string;
        dailyCalorieTarget: number | null;
        weeklyRunningTargetKm: number | null;
        targetWeightKg: number | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
