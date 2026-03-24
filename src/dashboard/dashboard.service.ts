import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { startOfDay, endOfDay, subDays } from 'date-fns';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getSummary(userId: string) {
    const now = new Date();
    const todayStart = startOfDay(now);
    const todayEnd = endOfDay(now);
    const sevenDaysAgo = startOfDay(subDays(now, 6));

    // Today's Meal Logs
    const todayMeals = await this.prisma.mealLog.findMany({
      where: {
        userId,
        date: { gte: todayStart, lte: todayEnd },
      },
    });

    // Today's Running Logs
    const todayRuns = await this.prisma.runningLog.findMany({
      where: {
        userId,
        date: { gte: todayStart, lte: todayEnd },
      },
    });

    // Goals
    const goal = await this.prisma.goal.findUnique({
      where: { userId },
    });

    // Last 7 Days Data
    const weeklyMeals = await this.prisma.mealLog.findMany({
      where: {
        userId,
        date: { gte: sevenDaysAgo, lte: todayEnd },
      },
    });

    const weeklyRuns = await this.prisma.runningLog.findMany({
      where: {
        userId,
        date: { gte: sevenDaysAgo, lte: todayEnd },
      },
    });

    // Calculations
    const todayCaloriesIn = todayMeals.reduce((sum, item) => sum + item.calories * item.quantity, 0);
    const todayCaloriesOut = todayRuns.reduce((sum, item) => sum + item.caloriesBurned, 0);
    const todayDistance = todayRuns.reduce((sum, item) => sum + item.distanceKm, 0);

    const weeklyCaloriesIn = weeklyMeals.reduce((sum, item) => sum + item.calories * item.quantity, 0);
    const weeklyCaloriesOut = weeklyRuns.reduce((sum, item) => sum + item.caloriesBurned, 0);
    const weeklyDistance = weeklyRuns.reduce((sum, item) => sum + item.distanceKm, 0);

    // Daily History for Charts (Last 7 Days)
    const dailyHistory = [];
    for (let i = 6; i >= 0; i--) {
      const day = startOfDay(subDays(now, i));
      const dayEnd = endOfDay(day);

      const dayMeals = weeklyMeals.filter(
        (m) => new Date(m.date) >= day && new Date(m.date) <= dayEnd,
      );
      const dayRuns = weeklyRuns.filter(
        (r) => new Date(r.date) >= day && new Date(r.date) <= dayEnd,
      );

      dailyHistory.push({
        date: day.toISOString(),
        label: day.toLocaleDateString('vi-VN', { weekday: 'short' }),
        caloriesIn: Math.round(dayMeals.reduce((sum, m) => sum + m.calories * m.quantity, 0)),
        distance: parseFloat(dayRuns.reduce((sum, r) => sum + r.distanceKm, 0).toFixed(2)),
      });
    }

    return {
      today: {
        caloriesIn: Math.round(todayCaloriesIn),
        caloriesOut: Math.round(todayCaloriesOut),
        netCalories: Math.round(todayCaloriesIn - todayCaloriesOut),
        totalDistance: parseFloat(todayDistance.toFixed(2)),
        goalCalories: goal?.dailyCalorieTarget || 2000,
        calorieDeviation: goal ? Math.round(todayCaloriesIn - goal.dailyCalorieTarget) : 0,
      },
      weekly: {
        totalCaloriesIn: Math.round(weeklyCaloriesIn),
        totalCaloriesOut: Math.round(weeklyCaloriesOut),
        totalDistance: parseFloat(weeklyDistance.toFixed(2)),
        goalWeeklyDistance: goal?.weeklyRunningTargetKm || 0,
      },
      dailyHistory,
    };
  }
}
