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
exports.RunController = void 0;
const common_1 = require("@nestjs/common");
const run_service_1 = require("./run.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
const start_run_dto_1 = require("./dto/start-run.dto");
const finish_run_dto_1 = require("./dto/finish-run.dto");
const add_points_dto_1 = require("./dto/add-points.dto");
const leaderboard_service_1 = require("./leaderboard.service");
let RunController = class RunController {
    constructor(runService, leaderboardService) {
        this.runService = runService;
        this.leaderboardService = leaderboardService;
    }
    async getLeaderboard(period = leaderboard_service_1.LeaderboardPeriod.ALL_TIME, category = leaderboard_service_1.LeaderboardCategory.DISTANCE, limit = '10') {
        return this.leaderboardService.getLeaderboard(period, category, +limit);
    }
    async getMyRank(userId, period = leaderboard_service_1.LeaderboardPeriod.ALL_TIME, category = leaderboard_service_1.LeaderboardCategory.DISTANCE) {
        return this.leaderboardService.getUserRank(userId, period, category);
    }
    getCurrentSession(userId) {
        return this.runService.getCurrentSession(userId);
    }
    getStats(userId) {
        return this.runService.getUserStats(userId);
    }
    getAll(userId, page, limit) {
        return this.runService.findAll(userId, +page || 1, +limit || 10);
    }
    getOne(userId, sessionId) {
        return this.runService.findOne(userId, sessionId);
    }
    getPoints(userId, sessionId) {
        return this.runService.getPoints(userId, sessionId);
    }
    startSession(userId, dto) {
        return this.runService.startSession(userId, dto);
    }
    pauseSession(userId) {
        return this.runService.pauseSession(userId);
    }
    resumeSession(userId) {
        return this.runService.resumeSession(userId);
    }
    finishSession(userId, sessionId, dto) {
        return this.runService.finishSession(userId, sessionId, dto);
    }
    addPoints(userId, sessionId, dto) {
        return this.runService.addPoints(userId, sessionId, dto);
    }
    cancelSession(userId) {
        return this.runService.cancelSession(userId);
    }
};
exports.RunController = RunController;
__decorate([
    (0, common_1.Get)('leaderboard'),
    __param(0, (0, common_1.Query)('period')),
    __param(1, (0, common_1.Query)('category')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], RunController.prototype, "getLeaderboard", null);
__decorate([
    (0, common_1.Get)('leaderboard/me'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Query)('period')),
    __param(2, (0, common_1.Query)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], RunController.prototype, "getMyRank", null);
__decorate([
    (0, common_1.Get)('current'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "getCurrentSession", null);
__decorate([
    (0, common_1.Get)('stats'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':sessionId'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('sessionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "getOne", null);
__decorate([
    (0, common_1.Get)(':sessionId/points'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('sessionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "getPoints", null);
__decorate([
    (0, common_1.Post)('start'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, start_run_dto_1.StartRunDto]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "startSession", null);
__decorate([
    (0, common_1.Post)('pause'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "pauseSession", null);
__decorate([
    (0, common_1.Post)('resume'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "resumeSession", null);
__decorate([
    (0, common_1.Post)(':sessionId/finish'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('sessionId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, finish_run_dto_1.FinishRunDto]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "finishSession", null);
__decorate([
    (0, common_1.Post)(':sessionId/points'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('sessionId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, add_points_dto_1.AddPointsDto]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "addPoints", null);
__decorate([
    (0, common_1.Post)('cancel'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RunController.prototype, "cancelSession", null);
exports.RunController = RunController = __decorate([
    (0, common_1.Controller)('run'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [run_service_1.RunService,
        leaderboard_service_1.LeaderboardService])
], RunController);
//# sourceMappingURL=run.controller.js.map