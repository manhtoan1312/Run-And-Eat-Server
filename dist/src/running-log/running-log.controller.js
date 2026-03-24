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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RunningLogController = void 0;
const common_1 = require("@nestjs/common");
const running_log_service_1 = require("./running-log.service");
const create_running_log_dto_1 = require("./dto/create-running-log.dto");
const update_running_log_dto_1 = require("./dto/update-running-log.dto");
const running_log_query_dto_1 = require("./dto/running-log-query.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
let RunningLogController = class RunningLogController {
    constructor(runningLogService) {
        this.runningLogService = runningLogService;
    }
    create(userId, dto) {
        return this.runningLogService.create(userId, dto);
    }
    findAll(userId, query) {
        return this.runningLogService.findAll(userId, query);
    }
    findOne(userId, id) {
        return this.runningLogService.findOne(userId, id);
    }
    update(userId, id, dto) {
        return this.runningLogService.update(userId, id, dto);
    }
    remove(userId, id) {
        return this.runningLogService.remove(userId, id);
    }
};
exports.RunningLogController = RunningLogController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_running_log_dto_1.CreateRunningLogDto]),
    __metadata("design:returntype", void 0)
], RunningLogController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, running_log_query_dto_1.RunningLogQueryDto]),
    __metadata("design:returntype", void 0)
], RunningLogController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], RunningLogController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_running_log_dto_1.UpdateRunningLogDto]),
    __metadata("design:returntype", void 0)
], RunningLogController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], RunningLogController.prototype, "remove", null);
exports.RunningLogController = RunningLogController = __decorate([
    (0, common_1.Controller)('running-logs'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [running_log_service_1.RunningLogService])
], RunningLogController);
//# sourceMappingURL=running-log.controller.js.map