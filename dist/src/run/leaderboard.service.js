"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaderboardService = exports.LeaderboardCategory = exports.LeaderboardPeriod = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
var LeaderboardPeriod;
(function (LeaderboardPeriod) {
    LeaderboardPeriod["DAILY"] = "daily";
    LeaderboardPeriod["WEEKLY"] = "weekly";
    LeaderboardPeriod["MONTHLY"] = "monthly";
    LeaderboardPeriod["ALL_TIME"] = "all-time";
})(LeaderboardPeriod || (exports.LeaderboardPeriod = LeaderboardPeriod = {}));
var LeaderboardCategory;
(function (LeaderboardCategory) {
    LeaderboardCategory["DISTANCE"] = "totalDistanceMeters";
    LeaderboardCategory["DURATION"] = "totalDurationSeconds";
    LeaderboardCategory["CALORIES"] = "totalCaloriesBurned";
    LeaderboardCategory["RUNS"] = "totalRuns";
})(LeaderboardCategory || (exports.LeaderboardCategory = LeaderboardCategory = {}));
let LeaderboardService = class LeaderboardService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getLeaderboard(period, category, limit = 10) {
        try {
            const dateFilter = this.getDateFilter(period);
            const categoryField = category;
            console.log(`[LeaderboardService] getLeaderboard: period=${period}, category=${category}, limit=${limit}`);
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
            const results = await this.prisma.$queryRawUnsafe(query);
            console.log(`[LeaderboardService] Found ${results.length} results`);
            return results.map((item, index) => ({
                ...item,
                rank: (index + 1).toString(),
                totalDistanceMeters: Number(item.totalDistanceMeters || 0),
                totalRuns: Number(item.totalRuns || 0),
                totalCaloriesBurned: Number(item.totalCaloriesBurned || 0),
                totalDurationSeconds: Number(item.totalDurationSeconds || 0),
            }));
        }
        catch (err) {
            console.error('[LeaderboardService] Error in getLeaderboard:', err);
            throw err;
        }
    }
    async getUserRank(userId, period, category) {
        try {
            const dateFilter = this.getDateFilter(period);
            console.log(`[LeaderboardService] getUserRank: userId=${userId}, period=${period}, category=${category}`);
            const categoryToSql = {
                [LeaderboardCategory.DISTANCE]: 'SUM(distanceMeters)',
                [LeaderboardCategory.DURATION]: 'SUM(durationSeconds)',
                [LeaderboardCategory.CALORIES]: 'SUM(caloriesBurned)',
                [LeaderboardCategory.RUNS]: 'COUNT(*)',
            };
            const categorySql = categoryToSql[category] || 'SUM(distanceMeters)';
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
            const userStatsResults = await this.prisma.$queryRawUnsafe(userStatsQuery);
            if (userStatsResults.length === 0) {
                console.log(`[LeaderboardService] getUserRank: No stats found for user ${userId}`);
                return null;
            }
            const userStats = userStatsResults[0];
            const userValue = Number(userStats[category] || 0);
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
            const rankResults = await this.prisma.$queryRawUnsafe(rankQuery);
            const rank = (Number(rankResults[0]?.rankCount || 0) + 1).toString();
            const profile = await this.prisma.profile.findUnique({ where: { userId } });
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
        }
        catch (err) {
            console.error('[LeaderboardService] Error in getUserRank:', err);
            return null;
        }
    }
    getDateFilter(period) {
        const now = new Date();
        let startDate;
        switch (period) {
            case LeaderboardPeriod.DAILY:
                startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                break;
            case LeaderboardPeriod.WEEKLY:
                const day = now.getDay() || 7;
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
        const formattedDate = startDate.toISOString().slice(0, 19).replace('T', ' ');
        return `AND startedAt >= '${formattedDate}'`;
    }
};
exports.LeaderboardService = LeaderboardService;
exports.LeaderboardService = LeaderboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LeaderboardService);
//# sourceMappingURL=leaderboard.service.js.map