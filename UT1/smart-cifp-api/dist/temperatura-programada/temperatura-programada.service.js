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
exports.TemperaturaProgramadaService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
function toApiTemperatura(t) {
    const dos = (n) => String(n ?? 0).padStart(2, '0');
    return {
        id: t.id,
        codigoEstancia: t.codigo_estancia,
        temperaturaConfort: t.temperatura_confort,
        fecha: t.fecha ? t.fecha.toISOString().slice(0, 10) : null,
        hora: `${dos(t.horas)}:${dos(t.minutos)}:${dos(t.segundos)}`,
    };
}
let TemperaturaProgramadaService = class TemperaturaProgramadaService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async insertarNuevaTemperatura(dto) {
        const ahora = new Date();
        const hoy = new Date(Date.UTC(ahora.getFullYear(), ahora.getMonth(), ahora.getDate()));
        const creada = await this.prisma.$transaction(async (tx) => {
            const estancia = await tx.estancias.findUnique({
                where: { codigo_estancia: dto.codigoEstancia },
            });
            if (!estancia) {
                throw new common_1.NotFoundException(`Estancia ${dto.codigoEstancia} no encontrada`);
            }
            return tx.temperatura_programada.create({
                data: {
                    codigo_estancia: dto.codigoEstancia,
                    temperatura_confort: dto.temperaturaConfort,
                    fecha: hoy,
                    horas: ahora.getHours(),
                    minutos: ahora.getMinutes(),
                    segundos: ahora.getSeconds(),
                },
            });
        });
        return toApiTemperatura(creada);
    }
    async devolverNuevaTemperatura(filtro) {
        const where = {};
        if (filtro.codigoEstancia) {
            where.codigo_estancia = filtro.codigoEstancia;
        }
        if (filtro.desde || filtro.hasta) {
            where.fecha = {
                ...(filtro.desde ? { gte: new Date(filtro.desde) } : {}),
                ...(filtro.hasta ? { lte: new Date(filtro.hasta) } : {}),
            };
        }
        const [total, filas] = await this.prisma.$transaction([
            this.prisma.temperatura_programada.count({ where }),
            this.prisma.temperatura_programada.findMany({
                where,
                orderBy: [
                    { fecha: 'desc' },
                    { horas: 'desc' },
                    { minutos: 'desc' },
                    { segundos: 'desc' },
                    { id: 'desc' },
                ],
                take: filtro.limite,
                skip: filtro.desplazamiento,
            }),
        ]);
        return {
            total,
            limite: filtro.limite,
            desplazamiento: filtro.desplazamiento,
            datos: filas.map(toApiTemperatura),
        };
    }
};
exports.TemperaturaProgramadaService = TemperaturaProgramadaService;
exports.TemperaturaProgramadaService = TemperaturaProgramadaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TemperaturaProgramadaService);
//# sourceMappingURL=temperatura-programada.service.js.map