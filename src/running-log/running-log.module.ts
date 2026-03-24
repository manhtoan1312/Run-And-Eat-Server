import { Module } from '@nestjs/common';
import { RunningLogService } from './running-log.service';
import { RunningLogController } from './running-log.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [RunningLogService],
  controllers: [RunningLogController],
})
export class RunningLogModule {}
