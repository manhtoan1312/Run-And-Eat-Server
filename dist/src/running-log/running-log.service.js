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
exports.RunningLogService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let RunningLogService = class RunningLogService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const log = await this.prisma.runningLog.create({
            data: {
                userId,
                ...dto,
                date: new Date(dto.date),
            },
        });
        return this.formatLog(log);
    }
    async findAll(userId, query) {
        const { dateFrom, dateTo } = query;
        const where = { userId };
        if (dateFrom || dateTo) {
            where.date = {};
            if (dateFrom)
                where.date.gte = new Date(dateFrom);
            if (dateTo)
                where.date.lte = new Date(dateTo);
        }
        const logs = await this.prisma.runningLog.findMany({
            where,
            orderBy: { date: 'desc' },
        });
        return logs.map((log) => this.formatLog(log));
    }
    async findOne(userId, id) {
        const log = await this.prisma.runningLog.findFirst({
            where: { id, userId },
        });
        if (!log) {
            throw new common_1.NotFoundException('Không tìm thấy bản ghi chạy bộ');
        }
        return this.formatLog(log);
    }
    async update(userId, id, dto) {
        const existingLog = await this.prisma.runningLog.findFirst({
            where: { id, userId },
        });
        if (!existingLog) {
            throw new common_1.NotFoundException('Không tìm thấy bản ghi chạy bộ hoặc bạn không có quyền sửa');
        }
        const log = await this.prisma.runningLog.update({
            where: { id },
            data: {
                ...dto,
                date: dto.date ? new Date(dto.date) : undefined,
            },
        });
        return this.formatLog(log);
    }
    async remove(userId, id) {
        const existingLog = await this.prisma.runningLog.findFirst({
            where: { id, userId },
        });
        if (!existingLog) {
            throw new common_1.NotFoundException('Không tìm thấy bản ghi chạy bộ hoặc bạn không có quyền xóa');
        }
        await this.prisma.runningLog.delete({
            where: { id },
        });
        return { success: true, message: 'Đã xóa bản ghi chạy bộ' };
    }
    formatLog(log) {
        const pace = log.distanceKm > 0 ? log.durationMinutes / log.distanceKm : 0;
        return {
            id: log.id,
            date: log.date,
            distanceKm: log.distanceKm,
            durationMinutes: log.durationMinutes,
            caloriesBurned: log.caloriesBurned,
            note: log.note,
            pace: parseFloat(pace.toFixed(2)),
            paceUnit: 'min/km',
        };
    }
};
exports.RunningLogService = RunningLogService;
exports.RunningLogService = RunningLogService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RunningLogService);
//# sourceMappingURL=running-log.service.js.map