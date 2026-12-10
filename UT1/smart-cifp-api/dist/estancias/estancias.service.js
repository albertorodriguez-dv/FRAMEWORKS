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
exports.EstanciasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../prisma/prisma.service.js");
const INCLUDE_ESTANCIA = {
    temperatura_programada: {
        orderBy: [
            { fecha: 'desc' },
            { horas: 'desc' },
            { minutos: 'desc' },
            { segundos: 'desc' },
            { id: 'desc' },
        ],
        take: 1,
    },
};
function toApiEstancia(e) {
    return {
        codigo: e.codigo_estancia,
        metros: e.metros,
        nRadiadores: e.n_radiadores,
        temperaturaConfort: e.temperatura_programada[0]?.temperatura_confort ?? null,
    };
}
let EstanciasService = class EstanciasService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAll() {
        const estancias = await this.prisma.estancias.findMany({
            include: INCLUDE_ESTANCIA,
            orderBy: { codigo_estancia: 'asc' },
        });
        return estancias.map(toApiEstancia);
    }
    async getNumberElements() {
        const n = await this.prisma.estancias.count();
        return 'El número total de estancias es ' + n;
    }
    async getOne(id) {
        const e = await this.prisma.estancias.findUnique({
            where: { codigo_estancia: id },
            include: INCLUDE_ESTANCIA,
        });
        if (!e) {
            throw new common_1.NotFoundException(`No existe una estancia con el código: ${id}`);
        }
        return toApiEstancia(e);
    }
    async NumeroTotalRadiadores() {
        const r = await this.prisma.estancias.aggregate({
            _sum: { n_radiadores: true },
        });
        return r._sum.n_radiadores ?? 0;
    }
    async NumeroRadiadoresEstancias(id) {
        return (await this.getOne(id)).nRadiadores ?? 0;
    }
    async updateTemperaturaConfort(codigo, dto) {
        await this.prisma.$transaction(async (tx) => {
            const estancia = await tx.estancias.findUnique({
                where: { codigo_estancia: codigo },
            });
            if (!estancia) {
                throw new common_1.NotFoundException(`No existe una estancia con el código: ${codigo}`);
            }
            const ahora = new Date();
            await tx.temperatura_programada.create({
                data: {
                    codigo_estancia: codigo,
                    temperatura_confort: dto.temperaturaConfort,
                    fecha: new Date(Date.UTC(ahora.getFullYear(), ahora.getMonth(), ahora.getDate())),
                    horas: ahora.getHours(),
                    minutos: ahora.getMinutes(),
                    segundos: ahora.getSeconds(),
                },
            });
        });
        return this.getOne(codigo);
    }
};
exports.EstanciasService = EstanciasService;
exports.EstanciasService = EstanciasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], EstanciasService);
//# sourceMappingURL=estancias.service.js.map