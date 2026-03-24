import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export enum MealType {
  BREAKFAST = 'BREAKFAST',
  LUNCH = 'LUNCH',
  DINNER = 'DINNER',
  SNACK = 'SNACK',
}

export class CreateMealLogDto {
  @IsDateString({}, { message: 'Date không hợp lệ' })
  @IsNotEmpty({ message: 'Date không được để trống' })
  date: string;

  @IsEnum(MealType, { message: 'MealType phải là BREAKFAST, LUNCH, DINNER hoặc SNACK' })
  @IsNotEmpty({ message: 'MealType không được để trống' })
  mealType: string;

  @IsString({ message: 'FoodName phải là chuỗi' })
  @IsNotEmpty({ message: 'FoodName không được để trống' })
  foodName: string;

  @IsNumber({}, { message: 'Calories phải là số' })
  @Min(0, { message: 'Calories không được âm' })
  calories: number;

  @IsNumber({}, { message: 'Protein phải là số' })
  @Min(0, { message: 'Protein không được âm' })
  @IsOptional()
  protein?: number;

  @IsNumber({}, { message: 'Carbs phải là số' })
  @Min(0, { message: 'Carbs không được âm' })
  @IsOptional()
  carbs?: number;

  @IsNumber({}, { message: 'Fat phải là số' })
  @Min(0, { message: 'Fat không được âm' })
  @IsOptional()
  fat?: number;

  @IsNumber({}, { message: 'Quantity phải là số' })
  @Min(0.1, { message: 'Quantity phải lớn hơn 0' })
  quantity: number;

  @IsString({ message: 'Note phải là chuỗi' })
  @IsOptional()
  note?: string;
}
