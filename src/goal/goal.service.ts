import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateGoalDto } from './dto/update-goal.dto';

@Injectable()
export class GoalService {
  constructor(private prisma: PrismaService) {}

  async findOne(userId: string) {
    let goal = await this.prisma.goal.findUnique({
      where: { userId },
    });

    // Nếu chưa có goal, tạo mặc định hoặc trả về null tùy thiết kế.
    // Ở đây ta trả về null để FE biết và gợi ý tạo.
    return goal;
  }

  async upsert(userId: string, dto: UpdateGoalDto) {
    return this.prisma.goal.upsert({
      where: { userId },
      update: dto,
      create: {
        userId,
        ...dto,
      },
    });
  }
}
