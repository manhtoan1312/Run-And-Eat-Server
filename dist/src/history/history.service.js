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
exports.HistoryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const date_fns_1 = require("date-fns");
let HistoryService = class HistoryService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getHistory(userId, query) {
        const { startDate, endDate, type = 'all' } = query;
        const where = { userId };
        if (startDate || endDate) {
            where.date = {};
            if (startDate)
                where.date.gte = new Date(startDate);
            if (endDate)
                where.date.lte = new Date(endDate);
        }
        let mealLogs = [];
        let runningLogs = [];
        let runSessions = [];
        if (type === 'all' || type === 'meals') {
            mealLogs = await this.prisma.mealLog.findMany({
                where,
                orderBy: { date: 'desc' },
            });
        }
        if (type === 'all' || type === 'running') {
            runningLogs = await this.prisma.runningLog.findMany({
                where,
                orderBy: { date: 'desc' },
            });
            const sessionWhere = {
                userId,
                status: 'COMPLETED'
            };
            if (startDate || endDate) {
                sessionWhere.startedAt = {};
                if (startDate)
                    sessionWhere.startedAt.gte = new Date(startDate);
                if (endDate)
                    sessionWhere.startedAt.lte = new Date(endDate);
            }
            runSessions = await this.prisma.runSession.findMany({
                where: sessionWhere,
                orderBy: { startedAt: 'desc' },
            });
        }
        const groupsMap = new Map();
        const processItem = (item, itemType) => {
            const dateKey = (0, date_fns_1.startOfDay)(new Date(item.date)).toISOString();
            if (!groupsMap.has(dateKey)) {
                groupsMap.set(dateKey, {
                    date: dateKey,
                    summary: {
                        caloriesIn: 0,
                        caloriesOut: 0,
                        distance: 0,
                        mealCount: 0,
                        runCount: 0,
                    },
                    data: [],
                });
            }
            const group = groupsMap.get(dateKey);
            group.data.push({ ...item, type: itemType });
            if (itemType === 'MEAL') {
                group.summary.caloriesIn += item.calories * item.quantity;
                group.summary.mealCount += 1;
            }
            else {
                group.summary.caloriesOut += item.caloriesBurned;
                group.summary.distance += item.distanceKm;
                group.summary.runCount += 1;
                const minutes = item.durationMinutes;
                const distance = item.distanceKm;
                if (distance > 0) {
                    const paceTotalSeconds = Math.round((minutes * 60) / distance);
                    const paceMinutes = Math.floor(paceTotalSeconds / 60);
                    const paceSeconds = paceTotalSeconds % 60;
                    item.pace = `${paceMinutes}:${paceSeconds.toString().padStart(2, '0')}`;
                }
                else {
                    item.pace = '0:00';
                }
            }
        };
        mealLogs.forEach((m) => processItem(m, 'MEAL'));
        runningLogs.forEach((r) => processItem(r, 'RUN'));
        runSessions.forEach((s) => {
            processItem({
                id: s.id,
                date: s.startedAt,
                distanceKm: s.distanceMeters / 1000,
                durationMinutes: Math.round(s.durationSeconds / 60),
                caloriesBurned: s.caloriesBurned,
                note: s.note,
                isRealtime: true,
            }, 'RUN');
        });
        const result = Array.from(groupsMap.values()).map((g) => ({
            ...g,
            summary: {
                ...g.summary,
                caloriesIn: Math.round(g.summary.caloriesIn),
                caloriesOut: Math.round(g.summary.caloriesOut),
                netCalories: Math.round(g.summary.caloriesIn - g.summary.caloriesOut),
                distance: parseFloat(g.summary.distance.toFixed(2)),
            },
            data: g.data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
        }));
        return result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
};
exports.HistoryService = HistoryService;
exports.HistoryService = HistoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HistoryService);
//# sourceMappingURL=history.service.js.map