import { PrismaService } from '../prisma/prisma.service.js';
import { FindEstadosValvulaDto } from './dto/find-estados-valvula.dto.js';
export declare class EstadosValvulaService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(filtro: FindEstadosValvulaDto): Promise<{
        codigo_zona: string;
        id: number;
        id_usuario: number | null;
        fecha: Date;
        hora: Date;
        estado: import("../generated/prisma/enums").estados_valvula_estado;
        motivo: import("../generated/prisma/enums").estados_valvula_motivo;
    }[]>;
}
