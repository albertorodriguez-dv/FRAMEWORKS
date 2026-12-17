import { PrismaService } from '../prisma/prisma.service';
import { InsertarTemperaturaProgramadaDto } from './dto/insertar-temperatura-programada.dto';
import { DevolverTemperaturaProgramadaDto } from './dto/devolver-temperatura-programada.dto';
export declare class TemperaturaProgramadaService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    insertarNuevaTemperatura(dto: InsertarTemperaturaProgramadaDto): Promise<{
        id: number;
        codigoEstancia: string;
        temperaturaConfort: unknown;
        fecha: string | null;
        hora: string;
    }>;
    devolverNuevaTemperatura(filtro: DevolverTemperaturaProgramadaDto): Promise<{
        total: number;
        limite: number;
        desplazamiento: number;
        datos: {
            id: number;
            codigoEstancia: string;
            temperaturaConfort: unknown;
            fecha: string | null;
            hora: string;
        }[];
    }>;
}
