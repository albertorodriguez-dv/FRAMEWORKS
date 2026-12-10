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
exports.EstadosRadiadoresController = void 0;
const common_1 = require("@nestjs/common");
const find_estados_radiadores_dto_js_1 = require("./dto/find-estados-radiadores.dto.js");
const estados_radiadores_service_js_1 = require("./estados-radiadores.service.js");
let EstadosRadiadoresController = class EstadosRadiadoresController {
    service;
    constructor(service) {
        this.service = service;
    }
    findAll(filtro) {
        return this.service.findAll(filtro);
    }
};
exports.EstadosRadiadoresController = EstadosRadiadoresController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [find_estados_radiadores_dto_js_1.FindEstadosRadiadoresDto]),
    __metadata("design:returntype", void 0)
], EstadosRadiadoresController.prototype, "findAll", null);
exports.EstadosRadiadoresController = EstadosRadiadoresController = __decorate([
    (0, common_1.Controller)('estados-radiadores'),
    __metadata("design:paramtypes", [estados_radiadores_service_js_1.EstadosRadiadoresService])
], EstadosRadiadoresController);
//# sourceMappingURL=estados-radiadores.controller.js.map