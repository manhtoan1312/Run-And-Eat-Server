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
exports.ProfileService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ProfileService = class ProfileService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getProfile(userId) {
        const profile = await this.prisma.profile.findUnique({
            where: { userId },
        });
        if (!profile) {
            return this.prisma.profile.create({
                data: {
                    userId,
                    fullName: 'User',
                },
            });
        }
        return this.appendBmiInfo(profile);
    }
    async updateProfile(userId, dto) {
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
    appendBmiInfo(profile) {
        if (!profile.heightCm || !profile.weightKg) {
            return { ...profile, bmi: null, bmiCategory: 'Chưa đủ dữ liệu' };
        }
        const heightM = profile.heightCm / 100;
        const bmi = profile.weightKg / (heightM * heightM);
        const roundedBmi = parseFloat(bmi.toFixed(2));
        let category = '';
        if (roundedBmi < 18.5)
            category = 'Gầy';
        else if (roundedBmi < 24.9)
            category = 'Bình thường';
        else if (roundedBmi < 29.9)
            category = 'Thừa cân';
        else
            category = 'Béo phì';
        return {
            ...profile,
            bmi: roundedBmi,
            bmiCategory: category,
        };
    }
};
exports.ProfileService = ProfileService;
exports.ProfileService = ProfileService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProfileService);
//# sourceMappingURL=profile.service.js.map