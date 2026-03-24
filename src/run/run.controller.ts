import { Controller, Post, Get, Body, UseGuards, Param, Query, Request } from '@nestjs/common';
import { RunService } from './run.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { StartRunDto } from './dto/start-run.dto';
import { FinishRunDto } from './dto/finish-run.dto';
import { AddPointsDto } from './dto/add-points.dto';
import { LeaderboardService, LeaderboardPeriod, LeaderboardCategory } from './leaderboard.service';

@Controller('run')
@UseGuards(JwtAuthGuard)
export class RunController {
  constructor(
    private readonly runService: RunService,
    private readonly leaderboardService: LeaderboardService,
  ) {}

  @Get('leaderboard')
  async getLeaderboard(
    @Query('period') period: LeaderboardPeriod = LeaderboardPeriod.ALL_TIME,
    @Query('category') category: LeaderboardCategory = LeaderboardCategory.DISTANCE,
    @Query('limit') limit: string = '10',
  ) {
    return this.leaderboardService.getLeaderboard(period, category, +limit);
  }

  @Get('leaderboard/me')
  async getMyRank(
    @GetUser('id') userId: string,
    @Query('period') period: LeaderboardPeriod = LeaderboardPeriod.ALL_TIME,
    @Query('category') category: LeaderboardCategory = LeaderboardCategory.DISTANCE,
  ) {
    return this.leaderboardService.getUserRank(userId, period, category);
  }

  @Get('current')
  getCurrentSession(@GetUser('id') userId: string) {
    return this.runService.getCurrentSession(userId);
  }

  @Get('stats')
  getStats(@GetUser('id') userId: string) {
    return this.runService.getUserStats(userId);
  }

  @Get()
  getAll(
    @GetUser('id') userId: string,
    @Query('page') page: string,
    @Query('limit') limit: string,
  ) {
    return this.runService.findAll(userId, +page || 1, +limit || 10);
  }

  @Get(':sessionId')
  getOne(@GetUser('id') userId: string, @Param('sessionId') sessionId: string) {
    return this.runService.findOne(userId, sessionId);
  }

  @Get(':sessionId/points')
  getPoints(@GetUser('id') userId: string, @Param('sessionId') sessionId: string) {
    return this.runService.getPoints(userId, sessionId);
  }

  @Post('start')
  startSession(@GetUser('id') userId: string, @Body() dto: StartRunDto) {
    return this.runService.startSession(userId, dto);
  }

  @Post('pause')
  pauseSession(@GetUser('id') userId: string) {
    return this.runService.pauseSession(userId);
  }

  @Post('resume')
  resumeSession(@GetUser('id') userId: string) {
    return this.runService.resumeSession(userId);
  }

  @Post(':sessionId/finish')
  finishSession(
    @GetUser('id') userId: string,
    @Param('sessionId') sessionId: string,
    @Body() dto: FinishRunDto
  ) {
    return this.runService.finishSession(userId, sessionId, dto);
  }

  @Post(':sessionId/points')
  addPoints(
    @GetUser('id') userId: string,
    @Param('sessionId') sessionId: string,
    @Body() dto: AddPointsDto,
  ) {
    return this.runService.addPoints(userId, sessionId, dto);
  }

  @Post('cancel')
  cancelSession(@GetUser('id') userId: string) {
    return this.runService.cancelSession(userId);
  }
}
