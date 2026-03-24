import { IsDateString, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdateRunningLogDto {
  @IsDateString({}, { message: 'Date không hợp lệ' })
  @IsOptional()
  date?: string;

  @IsNumber({}, { message: 'DistanceKm phải là số' })
  @Min(0.1, { message: 'DistanceKm phải lớn hơn 0' })
  @IsOptional()
  distanceKm?: number;

  @IsInt({ message: 'DurationMinutes phải là số nguyên' })
  @Min(1, { message: 'DurationMinutes phải lớn hơn 0' })
  @IsOptional()
  durationMinutes?: number;

  @IsNumber({}, { message: 'CaloriesBurned phải là số' })
  @Min(0, { message: 'CaloriesBurned không được âm' })
  @IsOptional()
  caloriesBurned?: number;

  @IsString({ message: 'Note phải là chuỗi' })
  @IsOptional()
  note?: string;
}
