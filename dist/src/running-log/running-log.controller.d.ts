import { RunningLogService } from './running-log.service';
import { CreateRunningLogDto } from './dto/create-running-log.dto';
import { UpdateRunningLogDto } from './dto/update-running-log.dto';
import { RunningLogQueryDto } from './dto/running-log-query.dto';
export declare class RunningLogController {
    private readonly runningLogService;
    constructor(runningLogService: RunningLogService);
    create(userId: string, dto: CreateRunningLogDto): Promise<{
        id: any;
        date: any;
        distanceKm: any;
        durationMinutes: any;
        caloriesBurned: any;
        note: any;
        pace: number;
        paceUnit: string;
    }>;
    findAll(userId: string, query: RunningLogQueryDto): Promise<{
        id: any;
        date: any;
        distanceKm: any;
        durationMinutes: any;
        caloriesBurned: any;
        note: any;
        pace: number;
        paceUnit: string;
    }[]>;
    findOne(userId: string, id: string): Promise<{
        id: any;
        date: any;
        distanceKm: any;
        durationMinutes: any;
        caloriesBurned: any;
        note: any;
        pace: number;
        paceUnit: string;
    }>;
    update(userId: string, id: string, dto: UpdateRunningLogDto): Promise<{
        id: any;
        date: any;
        distanceKm: any;
        durationMinutes: any;
        caloriesBurned: any;
        note: any;
        pace: number;
        paceUnit: string;
    }>;
    remove(userId: string, id: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
