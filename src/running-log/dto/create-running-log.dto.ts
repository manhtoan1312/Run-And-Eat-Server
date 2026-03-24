import { IsDateString, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateRunningLogDto {
  @IsDateString({}, { message: 'Date không hợp lệ' })
  @IsNotEmpty({ message: 'Date không được để trống' })
  date: string;

  @IsNumber({}, { message: 'DistanceKm phải là số' })
  @Min(0.1, { message: 'DistanceKm phải lớn hơn 0' })
  distanceKm: number;

  @IsInt({ message: 'DurationMinutes phải là số nguyên' })
  @Min(1, { message: 'DurationMinutes phải lớn hơn 0' })
  durationMinutes: number;

  @IsNumber({}, { message: 'CaloriesBurned phải là số' })
  @Min(0, { message: 'CaloriesBurned không được âm' })
  caloriesBurned: number;

  @IsString({ message: 'Note phải là chuỗi' })
  @IsOptional()
  note?: string;
}
