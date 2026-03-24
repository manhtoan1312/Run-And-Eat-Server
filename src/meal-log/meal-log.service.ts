import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMealLogDto } from './dto/create-meal-log.dto';
import { UpdateMealLogDto } from './dto/update-meal-log.dto';
import { MealLogQueryDto } from './dto/meal-log-query.dto';

@Injectable()
export class MealLogService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateMealLogDto) {
    return this.prisma.mealLog.create({
      data: {
        userId,
        ...dto,
        date: new Date(dto.date),
      },
    });
  }

  async findAll(userId: string, query: MealLogQueryDto) {
    const { dateFrom, dateTo } = query;
    const where: any = { userId };

    if (dateFrom || dateTo) {
      where.date = {};
      if (dateFrom) where.date.gte = new Date(dateFrom);
      if (dateTo) where.date.lte = new Date(dateTo);
    }

    return this.prisma.mealLog.findMany({
      where,
      orderBy: { date: 'desc' },
    });
  }

  async findOne(userId: string, id: string) {
    const log = await this.prisma.mealLog.findFirst({
      where: { id, userId },
    });

    if (!log) {
      throw new NotFoundException('Không tìm thấy bản ghi bữa ăn');
    }

    return log;
  }

  async update(userId: string, id: string, dto: UpdateMealLogDto) {
    const existingLog = await this.prisma.mealLog.findFirst({
      where: { id, userId },
    });

    if (!existingLog) {
      throw new NotFoundException('Không tìm thấy bản ghi bữa ăn hoặc bạn không có quyền sửa');
    }

    return this.prisma.mealLog.update({
      where: { id },
      data: {
        ...dto,
        date: dto.date ? new Date(dto.date) : undefined,
      },
    });
  }

  async remove(userId: string, id: string) {
    const existingLog = await this.prisma.mealLog.findFirst({
      where: { id, userId },
    });

    if (!existingLog) {
      throw new NotFoundException('Không tìm thấy bản ghi bữa ăn hoặc bạn không có quyền xóa');
    }

    await this.prisma.mealLog.delete({
      where: { id },
    });

    return { success: true, message: 'Đã xóa bản ghi bữa ăn' };
  }
}
