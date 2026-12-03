import { FindEstadosValvulaDto } from './dto/find-estados-valvula.dto.js';
import { EstadosValvulaService } from './estados-valvula.service.js';
export declare class EstadosValvulaController {
    private readonly estadosValvulaService;
    constructor(estadosValvulaService: EstadosValvulaService);
    findAll(filtro: FindEstadosValvulaDto): Promise<{
        codigo_zona: string;
        id: number;
        id_usuario: number | null;
        fecha: Date;
        hora: Date;
        estado: import("../generated/prisma/enums.js").estados_valvula_estado;
        motivo: import("../generated/prisma/enums.js").estados_valvula_motivo;
    }[]>;
}
