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
exports.EstanciasController = void 0;
const common_1 = require("@nestjs/common");
const update_estancias_dto_js_1 = require("./dto/update-estancias.dto.js");
const estancias_service_js_1 = require("./estancias.service.js");
let EstanciasController = class EstanciasController {
    estanciasService;
    constructor(estanciasService) {
        this.estanciasService = estanciasService;
    }
    findAll() {
        return this.estanciasService.getAll();
    }
    getNumberElements() {
        return this.estanciasService.getNumberElements();
    }
    findOne(codigo) {
        return this.estanciasService.getOne(codigo);
    }
    actualizaEstancias(id, dto) {
        return this.estanciasService.actualizaTemperaturaConfort(id, dto.temperaturaConfort);
    }
};
exports.EstanciasController = EstanciasController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EstanciasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('total'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EstanciasController.prototype, "getNumberElements", null);
__decorate([
    (0, common_1.Get)(':codigo'),
    __param(0, (0, common_1.Param)('codigo')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EstanciasController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':codigo/estancias'),
    __param(0, (0, common_1.Param)('codigo')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_estancias_dto_js_1.UpdateTemperaturaConfortDto]),
    __metadata("design:returntype", void 0)
], EstanciasController.prototype, "actualizaEstancias", null);
exports.EstanciasController = EstanciasController = __decorate([
    (0, common_1.Controller)('estancias'),
    __metadata("design:paramtypes", [estancias_service_js_1.EstanciasService])
], EstanciasController);
//# sourceMappingURL=estancias.controller.js.map