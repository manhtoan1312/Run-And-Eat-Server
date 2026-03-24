import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRunningLogDto } from './dto/create-running-log.dto';
import { UpdateRunningLogDto } from './dto/update-running-log.dto';
import { RunningLogQueryDto } from './dto/running-log-query.dto';

@Injectable()
export class RunningLogService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateRunningLogDto) {
    const log = await this.prisma.runningLog.create({
      data: {
        userId,
        ...dto,
        date: new Date(dto.date),
      },
    });
    return this.formatLog(log);
  }

  async findAll(userId: string, query: RunningLogQueryDto) {
    const { dateFrom, dateTo } = query;
    const where: any = { userId };

    if (dateFrom || dateTo) {
      where.date = {};
      if (dateFrom) where.date.gte = new Date(dateFrom);
      if (dateTo) where.date.lte = new Date(dateTo);
    }

    const logs = await this.prisma.runningLog.findMany({
      where,
      orderBy: { date: 'desc' },
    });

    return logs.map((log) => this.formatLog(log));
  }

  async findOne(userId: string, id: string) {
    const log = await this.prisma.runningLog.findFirst({
      where: { id, userId },
    });

    if (!log) {
      throw new NotFoundException('Không tìm thấy bản ghi chạy bộ');
    }

    return this.formatLog(log);
  }

  async update(userId: string, id: string, dto: UpdateRunningLogDto) {
    // Verify ownership and existence
    const existingLog = await this.prisma.runningLog.findFirst({
      where: { id, userId },
    });

    if (!existingLog) {
      throw new NotFoundException('Không tìm thấy bản ghi chạy bộ hoặc bạn không có quyền sửa');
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

  async remove(userId: string, id: string) {
    // Verify ownership and existence
    const existingLog = await this.prisma.runningLog.findFirst({
      where: { id, userId },
    });

    if (!existingLog) {
      throw new NotFoundException('Không tìm thấy bản ghi chạy bộ hoặc bạn không có quyền xóa');
    }

    await this.prisma.runningLog.delete({
      where: { id },
    });

    return { success: true, message: 'Đã xóa bản ghi chạy bộ' };
  }

  private formatLog(log: any) {
    // Pace calculation: minutes per kilometer
    const pace = log.distanceKm > 0 ? log.durationMinutes / log.distanceKm : 0;
    
    // Clean response for mobile: pick exactly what's needed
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
}
