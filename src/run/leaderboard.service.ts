import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export enum LeaderboardPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  ALL_TIME = 'all-time',
}

export enum LeaderboardCategory {
  DISTANCE = 'totalDistanceMeters',
  DURATION = 'totalDurationSeconds',
  CALORIES = 'totalCaloriesBurned',
  RUNS = 'totalRuns',
}

@Injectable()
export class LeaderboardService {
  constructor(private prisma: PrismaService) {}

  async getLeaderboard(
    period: LeaderboardPeriod,
    category: LeaderboardCategory,
    limit: number = 10,
  ) {
    try {
      const dateFilter = this.getDateFilter(period);
      const categoryField = category;

      console.log(`[LeaderboardService] getLeaderboard: period=${period}, category=${category}, limit=${limit}`);

      // Fetch aggregated data
      // Removed CAST AS DOUBLE because it's not supported in some MySQL versions
      const query = `
        SELECT 
          s.userId,
          p.fullName,
          p.avatar,
          s.totalDistanceMeters,
          s.totalRuns,
          s.totalCaloriesBurned,
          s.totalDurationSeconds
        FROM (
          SELECT 
            userId,
            SUM(distanceMeters) as totalDistanceMeters,
            COUNT(*) as totalRuns,
            SUM(caloriesBurned) as totalCaloriesBurned,
            SUM(durationSeconds) as totalDurationSeconds
          FROM \`RunSession\`
          WHERE \`status\` = 'COMPLETED' ${dateFilter}
          GROUP BY userId
        ) as s
        JOIN \`User\` u ON s.userId = u.id
        JOIN \`Profile\` p ON u.id = p.userId
        ORDER BY s.${categoryField} DESC
        LIMIT ${limit}
      `;

      console.log(`[LeaderboardService] Executing query: ${query.substring(0, 100)}...`);
      const results: any[] = await this.prisma.$queryRawUnsafe(query);
      console.log(`[LeaderboardService] Found ${results.length} results`);
      
      // Calculate ranks and ensure numeric types in JavaScript
      return results.map((item, index) => ({
        ...item,
        rank: (index + 1).toString(),
        totalDistanceMeters: Number(item.totalDistanceMeters || 0),
        totalRuns: Number(item.totalRuns || 0),
        totalCaloriesBurned: Number(item.totalCaloriesBurned || 0),
        totalDurationSeconds: Number(item.totalDurationSeconds || 0),
      }));
    } catch (err) {
      console.error('[LeaderboardService] Error in getLeaderboard:', err);
      throw err;
    }
  }

  async getUserRank(
    userId: string,
    period: LeaderboardPeriod,
    category: LeaderboardCategory,
  ) {
    try {
      const dateFilter = this.getDateFilter(period);
      
      console.log(`[LeaderboardService] getUserRank: userId=${userId}, period=${period}, category=${category}`);

      const categoryToSql: Record<LeaderboardCategory, string> = {
        [LeaderboardCategory.DISTANCE]: 'SUM(distanceMeters)',
        [LeaderboardCategory.DURATION]: 'SUM(durationSeconds)',
        [LeaderboardCategory.CALORIES]: 'SUM(caloriesBurned)',
        [LeaderboardCategory.RUNS]: 'COUNT(*)',
      };

      const categorySql = categoryToSql[category] || 'SUM(distanceMeters)';

      // 1. Get the user's stats
      const userStatsQuery = `
        SELECT 
          userId,
          SUM(distanceMeters) as totalDistanceMeters,
          COUNT(*) as totalRuns,
          SUM(caloriesBurned) as totalCaloriesBurned,
          SUM(durationSeconds) as totalDurationSeconds
        FROM \`RunSession\`
        WHERE userId = '${userId}' AND status = 'COMPLETED' ${dateFilter}
        GROUP BY userId
      `;
      const userStatsResults: any[] = await this.prisma.$queryRawUnsafe(userStatsQuery);
      
      if (userStatsResults.length === 0) {
        console.log(`[LeaderboardService] getUserRank: No stats found for user ${userId}`);
        return null;
      }

      const userStats = userStatsResults[0];
      const userValue = Number(userStats[category] || 0);

      // 2. Count how many users have better stats for the rank
      const rankQuery = `
        SELECT COUNT(*) as rankCount 
        FROM (
          SELECT userId, ${categorySql} as total
          FROM \`RunSession\`
          WHERE \`status\` = 'COMPLETED' ${dateFilter}
          GROUP BY userId
          HAVING total > ${userValue}
        ) as better_users
      `;
      const rankResults: any[] = await this.prisma.$queryRawUnsafe(rankQuery);
      const rank = (Number(rankResults[0]?.rankCount || 0) + 1).toString();

      // Get profile info
      const profile = await this.prisma.profile.findUnique({ where: { userId } }) as any;

      return {
        rank,
        userId,
        fullName: profile?.fullName || 'Người dùng',
        avatar: profile?.avatar || null,
        totalDistanceMeters: Number(userStats.totalDistanceMeters || 0),
        totalRuns: Number(userStats.totalRuns || 0),
        totalCaloriesBurned: Number(userStats.totalCaloriesBurned || 0),
        totalDurationSeconds: Number(userStats.totalDurationSeconds || 0),
      };
    } catch (err) {
      console.error('[LeaderboardService] Error in getUserRank:', err);
      return null;
    }
  }

  private getDateFilter(period: LeaderboardPeriod): string {
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case LeaderboardPeriod.DAILY:
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case LeaderboardPeriod.WEEKLY:
        const day = now.getDay() || 7; // Sunday is 7
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day + 1);
        startDate.setHours(0, 0, 0, 0);
        break;
      case LeaderboardPeriod.MONTHLY:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case LeaderboardPeriod.ALL_TIME:
        return '';
      default:
        return '';
    }

    // MySQL format: YYYY-MM-DD HH:MM:SS
    const formattedDate = startDate.toISOString().slice(0, 19).replace('T', ' ');
    return `AND startedAt >= '${formattedDate}'`;
  }
}
