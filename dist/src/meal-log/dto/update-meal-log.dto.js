"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateMealLogDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_meal_log_dto_1 = require("./create-meal-log.dto");
class UpdateMealLogDto extends (0, mapped_types_1.PartialType)(create_meal_log_dto_1.CreateMealLogDto) {
}
exports.UpdateMealLogDto = UpdateMealLogDto;
//# sourceMappingURL=update-meal-log.dto.js.map