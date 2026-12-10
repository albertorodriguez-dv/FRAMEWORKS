import { FindLecturasDto } from './dto/find-lecturas.dto.js';
import { LecturasService } from './lecturas.service.js';
export declare class LecturasController {
    private readonly lecturasService;
    constructor(lecturasService: LecturasService);
    findAll(query: FindLecturasDto): Promise<{
        total: number;
        limite: number;
        desplazamiento: number;
        datos: ({
            estancias: {
                codigo_estancia: string;
            };
        } & {
            id: number;
            segundos: number | null;
            minutos: number | null;
            horas: number | null;
            fecha: Date | null;
            codigo_estancia: string;
            temperatura_aula: import("@prisma/client-runtime-utils").Decimal | null;
            humedad_aula: import("@prisma/client-runtime-utils").Decimal | null;
            fecha_hora: Date | null;
        })[];
    }>;
}
