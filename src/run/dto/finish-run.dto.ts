import { IsNumber, IsOptional, IsString } from 'class-validator';

export class FinishRunDto {
  @IsNumber()
  distanceMeters: number;

  @IsNumber()
  durationSeconds: number;

  @IsOptional()
  @IsNumber()
  caloriesBurned?: number;

  @IsOptional()
  @IsString()
  avgPace?: string;

  @IsOptional()
  @IsNumber()
  avgSpeedKmh?: number;

  @IsOptional()
  @IsString()
  note?: string;
}
