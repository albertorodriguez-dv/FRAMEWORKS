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
exports.InsertarTemperaturaProgramadaDto = void 0;
const class_validator_1 = require("class-validator");
class InsertarTemperaturaProgramadaDto {
    codigoEstancia;
    temperaturaConfort;
}
exports.InsertarTemperaturaProgramadaDto = InsertarTemperaturaProgramadaDto;
__decorate([
    (0, class_validator_1.IsString)({ message: 'codigoEstancia debe ser un texto' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'codigoEstancia es obligatorio' }),
    __metadata("design:type", String)
], InsertarTemperaturaProgramadaDto.prototype, "codigoEstancia", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 1 }, { message: 'temperaturaConfort debe ser un número con un decimal como máximo' }),
    (0, class_validator_1.Min)(15, { message: 'temperaturaConfort no puede ser menor de 15ºC' }),
    (0, class_validator_1.Max)(28, { message: 'temperaturaConfort no puede ser mayor de 28ºC' }),
    __metadata("design:type", Number)
], InsertarTemperaturaProgramadaDto.prototype, "temperaturaConfort", void 0);
//# sourceMappingURL=insertar-temperatura-programada.dto.js.map