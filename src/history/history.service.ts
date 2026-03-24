import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { startOfDay } from 'date-fns';

@Injectable()
export class HistoryService {
  constructor(private prisma: PrismaService) {}

  async getHistory(userId: string, query: { startDate?: string; endDate?: string; type?: string }) {
    const { startDate, endDate, type = 'all' } = query;

    const where: any = { userId };
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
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

      // Also fetch real-time run sessions
      const sessionWhere: any = { 
        userId,
        status: 'COMPLETED'
      };
      if (startDate || endDate) {
        sessionWhere.startedAt = {};
        if (startDate) sessionWhere.startedAt.gte = new Date(startDate);
        if (endDate) sessionWhere.startedAt.lte = new Date(endDate);
      }

      runSessions = await this.prisma.runSession.findMany({
        where: sessionWhere,
        orderBy: { startedAt: 'desc' },
      });
    }

    // Combine and group by date
    const groupsMap = new Map<string, any>();

    const processItem = (item: any, itemType: 'MEAL' | 'RUN') => {
      const dateKey = startOfDay(new Date(item.date)).toISOString();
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
      } else {
        group.summary.caloriesOut += item.caloriesBurned;
        group.summary.distance += item.distanceKm;
        group.summary.runCount += 1;
        
        // Add calculated pace
        const minutes = item.durationMinutes;
        const distance = item.distanceKm;
        if (distance > 0) {
          const paceTotalSeconds = Math.round((minutes * 60) / distance);
          const paceMinutes = Math.floor(paceTotalSeconds / 60);
          const paceSeconds = paceTotalSeconds % 60;
          item.pace = `${paceMinutes}:${paceSeconds.toString().padStart(2, '0')}`;
        } else {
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

    // Convert to array and sort by date descending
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
}
