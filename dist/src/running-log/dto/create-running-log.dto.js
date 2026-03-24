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
exports.CreateRunningLogDto = void 0;
const class_validator_1 = require("class-validator");
class CreateRunningLogDto {
}
exports.CreateRunningLogDto = CreateRunningLogDto;
__decorate([
    (0, class_validator_1.IsDateString)({}, { message: 'Date không hợp lệ' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Date không được để trống' }),
    __metadata("design:type", String)
], CreateRunningLogDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'DistanceKm phải là số' }),
    (0, class_validator_1.Min)(0.1, { message: 'DistanceKm phải lớn hơn 0' }),
    __metadata("design:type", Number)
], CreateRunningLogDto.prototype, "distanceKm", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'DurationMinutes phải là số nguyên' }),
    (0, class_validator_1.Min)(1, { message: 'DurationMinutes phải lớn hơn 0' }),
    __metadata("design:type", Number)
], CreateRunningLogDto.prototype, "durationMinutes", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'CaloriesBurned phải là số' }),
    (0, class_validator_1.Min)(0, { message: 'CaloriesBurned không được âm' }),
    __metadata("design:type", Number)
], CreateRunningLogDto.prototype, "caloriesBurned", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Note phải là chuỗi' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateRunningLogDto.prototype, "note", void 0);
//# sourceMappingURL=create-running-log.dto.js.map