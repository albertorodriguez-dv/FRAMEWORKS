import { FindLecturasDto } from './dto/find-lecturas.dto.js';
import { LecturasService } from './lecturas.service.js';
export declare class LecturasController {
    private readonly lecturasService;
    constructor(lecturasService: LecturasService);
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
