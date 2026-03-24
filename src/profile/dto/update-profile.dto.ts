import { IsNumber, IsOptional, IsString, Min, IsDateString } from 'class-validator';

export class UpdateProfileDto {
  @IsString({ message: 'FullName phải là chuỗi' })
  @IsOptional()
  fullName?: string;

  @IsString({ message: 'Gender phải là chuỗi' })
  @IsOptional()
  gender?: string;

  @IsDateString({}, { message: 'BirthDate không hợp lệ' })
  @IsOptional()
  birthDate?: string;

  @IsNumber({}, { message: 'HeightCm phải là số' })
  @Min(0.1, { message: 'HeightCm phải lớn hơn 0' })
  @IsOptional()
  heightCm?: number;

  @IsNumber({}, { message: 'WeightKg phải là số' })
  @Min(0.1, { message: 'WeightKg phải lớn hơn 0' })
  @IsOptional()
  weightKg?: number;
}
