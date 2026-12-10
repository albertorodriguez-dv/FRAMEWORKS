import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { FindEstadosRadiadoresDto } from './dto/find-estados-radiadores.dto.js';
export declare class EstadosRadiadoresService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(filtro: FindEstadosRadiadoresDto): Prisma.PrismaPromise<{
        id: number;
        segundos: number | null;
        minutos: number | null;
        horas: number | null;
        fecha: Date | null;
        codigo_estancia: string;
        estado_radiadores: string;
    }[]>;
}
