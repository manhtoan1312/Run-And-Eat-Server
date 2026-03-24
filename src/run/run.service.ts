import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SessionStatus } from '@prisma/client';
import { StartRunDto } from './dto/start-run.dto';
import { FinishRunDto } from './dto/finish-run.dto';
import { AddPointsDto } from './dto/add-points.dto';
import { getDistance, calculatePace, calculateSpeed } from './utils/geo.util';

@Injectable()
export class RunService {
  constructor(private prisma: PrismaService) {}

  async getCurrentSession(userId: string) {
    return this.prisma.runSession.findFirst({
      where: {
        userId,
        status: {
          in: [SessionStatus.IN_PROGRESS, SessionStatus.PAUSED],
        },
      },
      include: {
        _count: {
          select: { points: true },
        },
      },
    });
  }

  async startSession(userId: string, dto: StartRunDto) {
    const activeSession = await this.getCurrentSession(userId);
    if (activeSession) {
      throw new BadRequestException('You already have an active run session');
    }

    return this.prisma.runSession.create({
      data: {
        userId,
        status: SessionStatus.IN_PROGRESS,
        startedAt: new Date(),
        note: dto.note,
      },
    });
  }

  async pauseSession(userId: string) {
    const session = await this.getCurrentSession(userId);
    if (!session || session.status !== SessionStatus.IN_PROGRESS) {
      throw new BadRequestException('No running session to pause');
    }

    return this.prisma.runSession.update({
      where: { id: session.id },
      data: { status: SessionStatus.PAUSED },
    });
  }

  async resumeSession(userId: string) {
    const session = await this.getCurrentSession(userId);
    if (!session || session.status !== SessionStatus.PAUSED) {
      throw new BadRequestException('No paused session to resume');
    }

    return this.prisma.runSession.update({
      where: { id: session.id },
      data: { status: SessionStatus.IN_PROGRESS },
    });
  }

  async finishSession(userId: string, sessionId: string, dto: FinishRunDto) {
    // 1. Check if session exists and belongs to user
    const session = await this.prisma.runSession.findUnique({
      where: { id: sessionId },
    });

    if (!session || session.userId !== userId) {
      throw new NotFoundException('Run session not found');
    }

    // 2. IDEMPOTENCY: If already completed, just return it
    if (session.status === SessionStatus.COMPLETED) {
      return session;
    }

    if (
      session.status !== SessionStatus.IN_PROGRESS &&
      session.status !== SessionStatus.PAUSED
    ) {
      throw new BadRequestException('Cannot finish a non-active session');
    }

    // 3. TRANSACTION: Atomic update of session and user stats
    return this.prisma.$transaction(async (tx) => {
      // Update session to COMPLETED
      const completedSession = await tx.runSession.update({
        where: { id: sessionId },
        data: {
          status: SessionStatus.COMPLETED,
          endedAt: new Date(),
          distanceMeters: dto.distanceMeters,
          durationSeconds: dto.durationSeconds,
          caloriesBurned: dto.caloriesBurned || session.caloriesBurned,
          avgPace: dto.avgPace || session.avgPace,
          avgSpeedKmh: dto.avgSpeedKmh || session.avgSpeedKmh,
          note: dto.note || session.note,
        },
      });

      // Update User Stats incrementally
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

  async addPoints(userId: string, sessionId: string, dto: AddPointsDto) {
    const session = await this.prisma.runSession.findUnique({
      where: { id: sessionId },
      include: { points: { orderBy: { recordedAt: 'desc' }, take: 1 } },
    });

    if (!session || session.userId !== userId) {
      throw new BadRequestException('Session not found or access denied');
    }

    if (
      session.status !== SessionStatus.IN_PROGRESS &&
      session.status !== SessionStatus.PAUSED
    ) {
      throw new BadRequestException(
        'Cannot add points to a non-active session',
      );
    }

    // Anti-double-counting: Lọc các điểm đã được lưu dựa trên recordedAt
    const lastPoint = session.points[0];
    const newPoints = dto.points
      .filter((p) => {
        const recordedAt = new Date(p.recordedAt);
        return !lastPoint || recordedAt > lastPoint.recordedAt;
      })
      .sort(
        (a, b) =>
          new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime(),
      );

    if (newPoints.length === 0) return session;

    // Filter points with poor accuracy (e.g. > 30m)
    const filteredPoints = newPoints.filter(
      (p) => !p.accuracy || p.accuracy <= 30,
    );

    let distanceDelta = 0;
    let prevPoint = lastPoint;

    for (const p of filteredPoints) {
      if (prevPoint) {
        distanceDelta += getDistance(
          prevPoint.lat,
          prevPoint.lng,
          p.lat,
          p.lng,
        );
      }
      prevPoint = p as any; // Temporary cast for calculation
    }

    // Save points to DB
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

    // Update session metrics
    const newDistance = session.distanceMeters + distanceDelta;
    // Calculate total duration in seconds from start to last recorded point
    const lastRecordedAt = new Date(
      filteredPoints[filteredPoints.length - 1].recordedAt,
    );
    const durationFromStart = Math.floor(
      (lastRecordedAt.getTime() - new Date(session.startedAt).getTime()) / 1000,
    );

    return this.prisma.runSession.update({
      where: { id: sessionId },
      data: {
        distanceMeters: newDistance,
        durationSeconds:
          durationFromStart > 0 ? durationFromStart : session.durationSeconds,
        avgPace: calculatePace(
          durationFromStart > 0 ? durationFromStart : session.durationSeconds,
          newDistance,
        ),
        avgSpeedKmh: calculateSpeed(
          durationFromStart > 0 ? durationFromStart : session.durationSeconds,
          newDistance,
        ),
      },
    });
  }

  async cancelSession(userId: string) {
    const session = await this.getCurrentSession(userId);
    if (!session) {
      throw new BadRequestException('No active session to cancel');
    }

    return this.prisma.runSession.update({
      where: { id: session.id },
      data: {
        status: SessionStatus.CANCELLED,
        endedAt: new Date(),
      },
    });
  }

  async getUserStats(userId: string) {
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

  async findAll(userId: string, page: number = 1, limit: number = 10) {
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

  async findOne(userId: string, sessionId: string) {
    const session = await this.prisma.runSession.findUnique({
      where: { id: sessionId },
    });

    if (!session || session.userId !== userId) {
      throw new NotFoundException('Run session not found');
    }

    return session;
  }

  async getPoints(userId: string, sessionId: string) {
    // Verify ownership first
    const session = await this.prisma.runSession.findUnique({
      where: { id: sessionId },
      select: { userId: true },
    });

    if (!session || session.userId !== userId) {
      throw new NotFoundException('Run session not found');
    }

    return this.prisma.runPoint.findMany({
      where: { runSessionId: sessionId },
      orderBy: { recordedAt: 'asc' },
    });
  }
}
