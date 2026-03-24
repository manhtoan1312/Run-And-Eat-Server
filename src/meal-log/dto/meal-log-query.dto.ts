import { IsDateString, IsOptional } from 'class-validator';

export class MealLogQueryDto {
  @IsDateString({}, { message: 'dateFrom không hợp lệ' })
  @IsOptional()
  dateFrom?: string;

  @IsDateString({}, { message: 'dateTo không hợp lệ' })
  @IsOptional()
  dateTo?: string;
}
