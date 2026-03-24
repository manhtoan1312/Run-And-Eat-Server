import { MealLogService } from './meal-log.service';
import { CreateMealLogDto } from './dto/create-meal-log.dto';
import { UpdateMealLogDto } from './dto/update-meal-log.dto';
import { MealLogQueryDto } from './dto/meal-log-query.dto';
export declare class MealLogController {
    private readonly mealLogService;
    constructor(mealLogService: MealLogService);
    create(userId: string, dto: CreateMealLogDto): Promise<{
        id: string;
        userId: string;
        date: Date;
        mealType: string;
        foodName: string;
        calories: number;
        protein: number | null;
        carbs: number | null;
        fat: number | null;
        quantity: number;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(userId: string, query: MealLogQueryDto): Promise<{
        id: string;
        userId: string;
        date: Date;
        mealType: string;
        foodName: string;
        calories: number;
        protein: number | null;
        carbs: number | null;
        fat: number | null;
        quantity: number;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(userId: string, id: string): Promise<{
        id: string;
        userId: string;
        date: Date;
        mealType: string;
        foodName: string;
        calories: number;
        protein: number | null;
        carbs: number | null;
        fat: number | null;
        quantity: number;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(userId: string, id: string, dto: UpdateMealLogDto): Promise<{
        id: string;
        userId: string;
        date: Date;
        mealType: string;
        foodName: string;
        calories: number;
        protein: number | null;
        carbs: number | null;
        fat: number | null;
        quantity: number;
        note: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(userId: string, id: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
