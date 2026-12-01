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
exports.EstadosValvulaService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../prisma/prisma.service.js");
let EstadosValvulaService = class EstadosValvulaService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(filtro) {
        const where = {};
        if (filtro.codigoZona) {
            where.codigo_zona = filtro.codigoZona;
        }
        if (filtro.fecha) {
            where.fecha = new Date(filtro.fecha);
        }
        return this.prisma.estados_valvula.findMany({
            where,
            orderBy: [{ fecha: 'asc' }, { hora: 'asc' }, { id: 'asc' }],
        });
    }
};
exports.EstadosValvulaService = EstadosValvulaService;
exports.EstadosValvulaService = EstadosValvulaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], EstadosValvulaService);
//# sourceMappingURL=estados-valvula.service.js.map