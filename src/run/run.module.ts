import { Module } from '@nestjs/common';
import { RunService } from './run.service';
import { RunController } from './run.controller';
import { LeaderboardService } from './leaderboard.service';

@Module({
  controllers: [RunController],
  providers: [RunService, LeaderboardService],
  exports: [RunService, LeaderboardService],
})
export class RunModule {}
