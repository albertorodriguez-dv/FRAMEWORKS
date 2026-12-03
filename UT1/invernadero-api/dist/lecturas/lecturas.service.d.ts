import { PrismaService } from '../prisma/prisma.service.js';
import { FindLecturasDto } from './dto/find-lecturas.dto.js';
export declare class LecturasService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(filtro: FindLecturasDto): Promise<{
        total: number;
        limite: number;
        desplazamiento: number;
        datos: ({
            zonas: {
                codigo_zona: string;
                nombre: string;
            };
        } & {
            codigo_zona: string;
            id: number;
            fecha_hora: Date | null;
            fecha: Date;
            hora: Date;
            temperatura_c: import("@prisma/client-runtime-utils").Decimal | null;
            humedad_suelo: import("@prisma/client-runtime-utils").Decimal | null;
            litros: import("@prisma/client-runtime-utils").Decimal;
        })[];
    }>;
}
