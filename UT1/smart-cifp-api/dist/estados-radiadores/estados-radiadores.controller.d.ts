import { FindEstadosRadiadoresDto } from './dto/find-estados-radiadores.dto.js';
import { EstadosRadiadoresService } from './estados-radiadores.service.js';
export declare class EstadosRadiadoresController {
    private readonly service;
    constructor(service: EstadosRadiadoresService);
    findAll(filtro: FindEstadosRadiadoresDto): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: number;
        segundos: number | null;
        minutos: number | null;
        horas: number | null;
        fecha: Date | null;
        codigo_estancia: string;
        estado_radiadores: string;
    }[]>;
}
