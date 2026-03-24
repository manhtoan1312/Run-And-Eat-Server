import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { RunningLogService } from './running-log.service';
import { CreateRunningLogDto } from './dto/create-running-log.dto';
import { UpdateRunningLogDto } from './dto/update-running-log.dto';
import { RunningLogQueryDto } from './dto/running-log-query.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('running-logs')
@UseGuards(JwtAuthGuard)
export class RunningLogController {
  constructor(private readonly runningLogService: RunningLogService) {}

  @Post()
  create(@GetUser('id') userId: string, @Body() dto: CreateRunningLogDto) {
    return this.runningLogService.create(userId, dto);
  }

  @Get()
  findAll(@GetUser('id') userId: string, @Query() query: RunningLogQueryDto) {
    return this.runningLogService.findAll(userId, query);
  }

  @Get(':id')
  findOne(@GetUser('id') userId: string, @Param('id') id: string) {
    return this.runningLogService.findOne(userId, id);
  }

  @Patch(':id')
  update(
    @GetUser('id') userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateRunningLogDto,
  ) {
    return this.runningLogService.update(userId, id, dto);
  }

  @Delete(':id')
  remove(@GetUser('id') userId: string, @Param('id') id: string) {
    return this.runningLogService.remove(userId, id);
  }
}
