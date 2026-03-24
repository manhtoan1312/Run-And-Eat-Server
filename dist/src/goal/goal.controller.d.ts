import { GoalService } from './goal.service';
import { UpdateGoalDto } from './dto/update-goal.dto';
export declare class GoalController {
    private readonly goalService;
    constructor(goalService: GoalService);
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
