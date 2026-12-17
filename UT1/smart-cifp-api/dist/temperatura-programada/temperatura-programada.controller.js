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
exports.TemperaturaProgramadaController = void 0;
const common_1 = require("@nestjs/common");
const temperatura_programada_service_1 = require("./temperatura-programada.service");
const insertar_temperatura_programada_dto_1 = require("./dto/insertar-temperatura-programada.dto");
const devolver_temperatura_programada_dto_1 = require("./dto/devolver-temperatura-programada.dto");
let TemperaturaProgramadaController = class TemperaturaProgramadaController {
    temperaturaProgramadaService;
    constructor(temperaturaProgramadaService) {
        this.temperaturaProgramadaService = temperaturaProgramadaService;
    }
    insertarNuevaTemperatura(dto) {
        return this.temperaturaProgramadaService.insertarNuevaTemperatura(dto);
    }
    devolverTemperaturasProgramadas(filtro) {
        return this.temperaturaProgramadaService.devolverNuevaTemperatura(filtro);
    }
};
exports.TemperaturaProgramadaController = TemperaturaProgramadaController;
__decorate([
    (0, common_1.Post)('insertar'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [insertar_temperatura_programada_dto_1.InsertarTemperaturaProgramadaDto]),
    __metadata("design:returntype", void 0)
], TemperaturaProgramadaController.prototype, "insertarNuevaTemperatura", null);
__decorate([
    (0, common_1.Get)('devolver'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [devolver_temperatura_programada_dto_1.DevolverTemperaturaProgramadaDto]),
    __metadata("design:returntype", void 0)
], TemperaturaProgramadaController.prototype, "devolverTemperaturasProgramadas", null);
exports.TemperaturaProgramadaController = TemperaturaProgramadaController = __decorate([
    (0, common_1.Controller)('temperatura-programada'),
    __metadata("design:paramtypes", [temperatura_programada_service_1.TemperaturaProgramadaService])
], TemperaturaProgramadaController);
//# sourceMappingURL=temperatura-programada.controller.js.map