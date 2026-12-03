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
exports.UpdateTemperaturaConfortDto = void 0;
const class_validator_1 = require("class-validator");
class UpdateTemperaturaConfortDto {
    temperaturaConfort;
}
exports.UpdateTemperaturaConfortDto = UpdateTemperaturaConfortDto;
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'La temperatura de confort debe ser un número' }),
    (0, class_validator_1.Min)(15, { message: 'La temperatura de confort no puede ser menor de 15ºC.' }),
    (0, class_validator_1.Max)(28, {
        message: 'La temperatura de confort no puede ser mayor de 28ºC.',
    }),
    __metadata("design:type", Number)
], UpdateTemperaturaConfortDto.prototype, "temperaturaConfort", void 0);
//# sourceMappingURL=update-estancias.dto.js.map