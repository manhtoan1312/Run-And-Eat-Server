import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    if (!profile) {
      // Create empty profile if not exists
      return this.prisma.profile.create({
        data: {
          userId,
          fullName: 'User',
        },
      });
    }

    return this.appendBmiInfo(profile);
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const profile = await this.prisma.profile.upsert({
      where: { userId },
      update: {
        ...dto,
        birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
      },
      create: {
        userId,
        fullName: dto.fullName || 'User',
        ...dto,
        birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
      },
    });

    return this.appendBmiInfo(profile);
  }

  private appendBmiInfo(profile: any) {
    if (!profile.heightCm || !profile.weightKg) {
      return { ...profile, bmi: null, bmiCategory: 'Chưa đủ dữ liệu' };
    }

    const heightM = profile.heightCm / 100;
    const bmi = profile.weightKg / (heightM * heightM);
    const roundedBmi = parseFloat(bmi.toFixed(2));

    let category = '';
    if (roundedBmi < 18.5) category = 'Gầy';
    else if (roundedBmi < 24.9) category = 'Bình thường';
    else if (roundedBmi < 29.9) category = 'Thừa cân';
    else category = 'Béo phì';

    return {
      ...profile,
      bmi: roundedBmi,
      bmiCategory: category,
    };
  }
}
