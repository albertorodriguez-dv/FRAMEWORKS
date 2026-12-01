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
exports.ZonasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../prisma/prisma.service.js");
function toApiZona(zona) {
    const umbral = zona.umbrales_riego[0];
    return {
        codigo: zona.codigo_zona,
        nombre: zona.nombre,
        cultivo: zona.cultivos.nombre,
        superficieM2: zona.superficie_m2,
        caudalLMin: zona.caudal_l_min,
        humedadSeca: umbral?.humedad_seca ?? null,
        humedadObjetivo: umbral?.humedad_objetivo ?? null,
    };
}
const INCLUDE_ZONA = {
    cultivos: true,
    umbrales_riego: {
        orderBy: { id: 'desc' },
        take: 1,
    },
};
let ZonasService = class ZonasService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async encuentraTodos() {
        const zonas = await this.prisma.zonas.findMany({
            include: INCLUDE_ZONA,
            orderBy: { codigo_zona: 'asc' },
        });
        return zonas.map(toApiZona);
    }
    async encuentraUno(id) {
        const zona = await this.prisma.zonas.findUnique({
            where: { codigo_zona: id },
            include: INCLUDE_ZONA,
        });
        if (!zona) {
            throw new common_1.NotFoundException(`Zona ${id} no encontrada`);
        }
        return toApiZona(zona);
    }
    async actualizaUmbrales(id, dto, idUsuario = null) {
        if (dto.humedadSeca >= dto.humedadObjetivo) {
            throw new common_1.BadRequestException('humedadSeca debe ser menor que humedadObjetivo');
        }
        await this.prisma.$transaction(async (tx) => {
            const zona = await tx.zonas.findUnique({ where: { codigo_zona: id } });
            if (!zona) {
                throw new common_1.NotFoundException(`Zona ${id} no encontrada`);
            }
            await tx.umbrales_riego.create({
                data: {
                    codigo_zona: id,
                    humedad_seca: dto.humedadSeca,
                    humedad_objetivo: dto.humedadObjetivo,
                    fecha_hora: new Date(),
                    id_usuario: idUsuario,
                },
            });
        });
        return this.encuentraUno(id);
    }
};
exports.ZonasService = ZonasService;
exports.ZonasService = ZonasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], ZonasService);
//# sourceMappingURL=zonas.service.js.map