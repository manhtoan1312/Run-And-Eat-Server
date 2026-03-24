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
exports.RunService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const geo_util_1 = require("./utils/geo.util");
let RunService = class RunService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCurrentSession(userId) {
        return this.prisma.runSession.findFirst({
            where: {
                userId,
                status: {
                    in: [client_1.SessionStatus.IN_PROGRESS, client_1.SessionStatus.PAUSED],
                },
            },
            include: {
                _count: {
                    select: { points: true },
                },
            },
        });
    }
    async startSession(userId, dto) {
        const activeSession = await this.getCurrentSession(userId);
        if (activeSession) {
            throw new common_1.BadRequestException('You already have an active run session');
        }
        return this.prisma.runSession.create({
            data: {
                userId,
                status: client_1.SessionStatus.IN_PROGRESS,
                startedAt: new Date(),
                note: dto.note,
            },
        });
    }
    async pauseSession(userId) {
        const session = await this.getCurrentSession(userId);
        if (!session || session.status !== client_1.SessionStatus.IN_PROGRESS) {
            throw new common_1.BadRequestException('No running session to pause');
        }
        return this.prisma.runSession.update({
            where: { id: session.id },
            data: { status: client_1.SessionStatus.PAUSED },
        });
    }
    async resumeSession(userId) {
        const session = await this.getCurrentSession(userId);
        if (!session || session.status !== client_1.SessionStatus.PAUSED) {
            throw new common_1.BadRequestException('No paused session to resume');
        }
        return this.prisma.runSession.update({
            where: { id: session.id },
            data: { status: client_1.SessionStatus.IN_PROGRESS },
        });
    }
    async finishSession(userId, sessionId, dto) {
        const session = await this.prisma.runSession.findUnique({
            where: { id: sessionId },
        });
        if (!session || session.userId !== userId) {
            throw new common_1.NotFoundException('Run session not found');
        }
        if (session.status === client_1.SessionStatus.COMPLETED) {
            return session;
        }
        if (session.status !== client_1.SessionStatus.IN_PROGRESS &&
            session.status !== client_1.SessionStatus.PAUSED) {
            throw new common_1.BadRequestException('Cannot finish a non-active session');
        }
        return this.prisma.$transaction(async (tx) => {
            const completedSession = await tx.runSession.update({
                where: { id: sessionId },
                data: {
                    status: client_1.SessionStatus.COMPLETED,
                    endedAt: new Date(),
                    distanceMeters: dto.distanceMeters,
                    durationSeconds: dto.durationSeconds,
                    caloriesBurned: dto.caloriesBurned || session.caloriesBurned,
                    avgPace: dto.avgPace || session.avgPace,
                    avgSpeedKmh: dto.avgSpeedKmh || session.avgSpeedKmh,
                    note: dto.note || session.note,
                },
            });
            await tx.userStats.upsert({
                where: { userId },
                create: {
                    userId,
                    totalDistanceMeters: dto.distanceMeters,
                    totalDurationSeconds: dto.durationSeconds,
                    totalCaloriesBurned: dto.caloriesBurned || 0,
                    totalRuns: 1,
                },
                update: {
                    totalDistanceMeters: { increment: dto.distanceMeters },
                    totalDurationSeconds: { increment: dto.durationSeconds },
                    totalCaloriesBurned: { increment: dto.caloriesBurned || 0 },
                    totalRuns: { increment: 1 },
                },
            });
            return completedSession;
        });
    }
    async addPoints(userId, sessionId, dto) {
        const session = await this.prisma.runSession.findUnique({
            where: { id: sessionId },
            include: { points: { orderBy: { recordedAt: 'desc' }, take: 1 } },
        });
        if (!session || session.userId !== userId) {
            throw new common_1.BadRequestException('Session not found or access denied');
        }
        if (session.status !== client_1.SessionStatus.IN_PROGRESS &&
            session.status !== client_1.SessionStatus.PAUSED) {
            throw new common_1.BadRequestException('Cannot add points to a non-active session');
        }
        const lastPoint = session.points[0];
        const newPoints = dto.points
            .filter((p) => {
            const recordedAt = new Date(p.recordedAt);
            return !lastPoint || recordedAt > lastPoint.recordedAt;
        })
            .sort((a, b) => new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime());
        if (newPoints.length === 0)
            return session;
        const filteredPoints = newPoints.filter((p) => !p.accuracy || p.accuracy <= 30);
        let distanceDelta = 0;
        let prevPoint = lastPoint;
        for (const p of filteredPoints) {
            if (prevPoint) {
                distanceDelta += (0, geo_util_1.getDistance)(prevPoint.lat, prevPoint.lng, p.lat, p.lng);
            }
            prevPoint = p;
        }
        await this.prisma.runPoint.createMany({
            data: filteredPoints.map((p) => ({
                runSessionId: sessionId,
                lat: p.lat,
                lng: p.lng,
                altitude: p.altitude,
                accuracy: p.accuracy,
                speed: p.speed,
                heading: p.heading,
                recordedAt: new Date(p.recordedAt),
            })),
        });
        const newDistance = session.distanceMeters + distanceDelta;
        const lastRecordedAt = new Date(filteredPoints[filteredPoints.length - 1].recordedAt);
        const durationFromStart = Math.floor((lastRecordedAt.getTime() - new Date(session.startedAt).getTime()) / 1000);
        return this.prisma.runSession.update({
            where: { id: sessionId },
            data: {
                distanceMeters: newDistance,
                durationSeconds: durationFromStart > 0 ? durationFromStart : session.durationSeconds,
                avgPace: (0, geo_util_1.calculatePace)(durationFromStart > 0 ? durationFromStart : session.durationSeconds, newDistance),
                avgSpeedKmh: (0, geo_util_1.calculateSpeed)(durationFromStart > 0 ? durationFromStart : session.durationSeconds, newDistance),
            },
        });
    }
    async cancelSession(userId) {
        const session = await this.getCurrentSession(userId);
        if (!session) {
            throw new common_1.BadRequestException('No active session to cancel');
        }
        return this.prisma.runSession.update({
            where: { id: session.id },
            data: {
                status: client_1.SessionStatus.CANCELLED,
                endedAt: new Date(),
            },
        });
    }
    async getUserStats(userId) {
        const stats = await this.prisma.userStats.findUnique({
            where: { userId },
        });
        if (!stats) {
            return {
                userId,
                totalDistanceMeters: 0,
                totalDurationSeconds: 0,
                totalCaloriesBurned: 0,
                totalRuns: 0,
            };
        }
        return stats;
    }
    async findAll(userId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [items, total] = await Promise.all([
            this.prisma.runSession.findMany({
                where: { userId },
                orderBy: { startedAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.runSession.count({ where: { userId } }),
        ]);
        return {
            items,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findOne(userId, sessionId) {
        const session = await this.prisma.runSession.findUnique({
            where: { id: sessionId },
        });
        if (!session || session.userId !== userId) {
            throw new common_1.NotFoundException('Run session not found');
        }
        return session;
    }
    async getPoints(userId, sessionId) {
        const session = await this.prisma.runSession.findUnique({
            where: { id: sessionId },
            select: { userId: true },
        });
        if (!session || session.userId !== userId) {
            throw new common_1.NotFoundException('Run session not found');
        }
        return this.prisma.runPoint.findMany({
            where: { runSessionId: sessionId },
            orderBy: { recordedAt: 'asc' },
        });
    }
};
exports.RunService = RunService;
exports.RunService = RunService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RunService);
//# sourceMappingURL=run.service.js.map