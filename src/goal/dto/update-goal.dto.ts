import { IsNumber, IsOptional, Min } from 'class-validator';

export class UpdateGoalDto {
  @IsNumber({}, { message: 'DailyCalorieTarget phải là số' })
  @Min(500, { message: 'DailyCalorieTarget tối thiểu là 500 kcal' })
  @IsOptional()
  dailyCalorieTarget?: number;

  @IsNumber({}, { message: 'WeeklyRunningTargetKm phải là số' })
  @Min(0, { message: 'WeeklyRunningTargetKm không được âm' })
  @IsOptional()
  weeklyRunningTargetKm?: number;

  @IsNumber({}, { message: 'TargetWeightKg phải là số' })
  @Min(30, { message: 'TargetWeightKg tối thiểu là 30kg' })
  @IsOptional()
  targetWeightKg?: number;
}
