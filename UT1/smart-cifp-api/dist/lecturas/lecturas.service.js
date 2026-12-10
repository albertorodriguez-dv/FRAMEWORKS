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
exports.LecturasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../prisma/prisma.service.js");
let LecturasService = class LecturasService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(filtro) {
        const where = {};
        if (filtro.codigoEstancia)
            where.codigo_estancia = filtro.codigoEstancia;
        if (filtro.desde || filtro.hasta) {
            where.fecha_hora = {
                ...(filtro.desde ? { gte: new Date(filtro.desde) } : {}),
                ...(filtro.hasta ? { lte: new Date(filtro.hasta) } : {}),
            };
        }
        const [total, datos] = await this.prisma.$transaction([
            this.prisma.lecturas.count({ where }),
            this.prisma.lecturas.findMany({
                where,
                include: { estancias: { select: { codigo_estancia: true } } },
                orderBy: { fecha_hora: 'desc' },
                take: filtro.limite,
                skip: filtro.desplazamiento,
            }),
        ]);
        return {
            total,
            limite: filtro.limite,
            desplazamiento: filtro.desplazamiento,
            datos,
        };
    }
};
exports.LecturasService = LecturasService;
exports.LecturasService = LecturasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], LecturasService);
//# sourceMappingURL=lecturas.service.js.map