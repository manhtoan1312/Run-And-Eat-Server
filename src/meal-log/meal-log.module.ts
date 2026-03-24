import { Module } from '@nestjs/common';
import { MealLogService } from './meal-log.service';
import { MealLogController } from './meal-log.controller';

@Module({
  providers: [MealLogService],
  controllers: [MealLogController],
  exports: [MealLogService],
})
export class MealLogModule {}
