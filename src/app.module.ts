import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ProfileModule } from './profile/profile.module';
import { RunningLogModule } from './running-log/running-log.module';
import { MealLogModule } from './meal-log/meal-log.module';
import { GoalModule } from './goal/goal.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { HistoryModule } from './history/history.module';
import { RunModule } from './run/run.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    ProfileModule,
    RunningLogModule,
    MealLogModule,
    GoalModule,
    DashboardModule,
    HistoryModule,
    RunModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
