import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { GoalService } from './goal.service';
import { UpdateGoalDto } from './dto/update-goal.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('goals')
@UseGuards(JwtAuthGuard)
export class GoalController {
  constructor(private readonly goalService: GoalService) {}

  @Get()
  findOne(@GetUser('id') userId: string) {
    return this.goalService.findOne(userId);
  }

  @Put()
  upsert(@GetUser('id') userId: string, @Body() dto: UpdateGoalDto) {
    return this.goalService.upsert(userId, dto);
  }
}
