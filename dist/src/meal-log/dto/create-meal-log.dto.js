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
exports.CreateMealLogDto = exports.MealType = void 0;
const class_validator_1 = require("class-validator");
var MealType;
(function (MealType) {
    MealType["BREAKFAST"] = "BREAKFAST";
    MealType["LUNCH"] = "LUNCH";
    MealType["DINNER"] = "DINNER";
    MealType["SNACK"] = "SNACK";
})(MealType || (exports.MealType = MealType = {}));
class CreateMealLogDto {
}
exports.CreateMealLogDto = CreateMealLogDto;
__decorate([
    (0, class_validator_1.IsDateString)({}, { message: 'Date không hợp lệ' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Date không được để trống' }),
    __metadata("design:type", String)
], CreateMealLogDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(MealType, { message: 'MealType phải là BREAKFAST, LUNCH, DINNER hoặc SNACK' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'MealType không được để trống' }),
    __metadata("design:type", String)
], CreateMealLogDto.prototype, "mealType", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'FoodName phải là chuỗi' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'FoodName không được để trống' }),
    __metadata("design:type", String)
], CreateMealLogDto.prototype, "foodName", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Calories phải là số' }),
    (0, class_validator_1.Min)(0, { message: 'Calories không được âm' }),
    __metadata("design:type", Number)
], CreateMealLogDto.prototype, "calories", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Protein phải là số' }),
    (0, class_validator_1.Min)(0, { message: 'Protein không được âm' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateMealLogDto.prototype, "protein", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Carbs phải là số' }),
    (0, class_validator_1.Min)(0, { message: 'Carbs không được âm' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateMealLogDto.prototype, "carbs", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Fat phải là số' }),
    (0, class_validator_1.Min)(0, { message: 'Fat không được âm' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateMealLogDto.prototype, "fat", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Quantity phải là số' }),
    (0, class_validator_1.Min)(0.1, { message: 'Quantity phải lớn hơn 0' }),
    __metadata("design:type", Number)
], CreateMealLogDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Note phải là chuỗi' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateMealLogDto.prototype, "note", void 0);
//# sourceMappingURL=create-meal-log.dto.js.map