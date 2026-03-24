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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const date_fns_1 = require("date-fns");
let DashboardService = class DashboardService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSummary(userId) {
        const now = new Date();
        const todayStart = (0, date_fns_1.startOfDay)(now);
        const todayEnd = (0, date_fns_1.endOfDay)(now);
        const sevenDaysAgo = (0, date_fns_1.startOfDay)((0, date_fns_1.subDays)(now, 6));
        const todayMeals = await this.prisma.mealLog.findMany({
            where: {
                userId,
                date: { gte: todayStart, lte: todayEnd },
            },
        });
        const todayRuns = await this.prisma.runningLog.findMany({
            where: {
                userId,
                date: { gte: todayStart, lte: todayEnd },
            },
        });
        const goal = await this.prisma.goal.findUnique({
            where: { userId },
        });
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
        const todayCaloriesIn = todayMeals.reduce((sum, item) => sum + item.calories * item.quantity, 0);
        const todayCaloriesOut = todayRuns.reduce((sum, item) => sum + item.caloriesBurned, 0);
        const todayDistance = todayRuns.reduce((sum, item) => sum + item.distanceKm, 0);
        const weeklyCaloriesIn = weeklyMeals.reduce((sum, item) => sum + item.calories * item.quantity, 0);
        const weeklyCaloriesOut = weeklyRuns.reduce((sum, item) => sum + item.caloriesBurned, 0);
        const weeklyDistance = weeklyRuns.reduce((sum, item) => sum + item.distanceKm, 0);
        const dailyHistory = [];
        for (let i = 6; i >= 0; i--) {
            const day = (0, date_fns_1.startOfDay)((0, date_fns_1.subDays)(now, i));
            const dayEnd = (0, date_fns_1.endOfDay)(day);
            const dayMeals = weeklyMeals.filter((m) => new Date(m.date) >= day && new Date(m.date) <= dayEnd);
            const dayRuns = weeklyRuns.filter((r) => new Date(r.date) >= day && new Date(r.date) <= dayEnd);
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
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map