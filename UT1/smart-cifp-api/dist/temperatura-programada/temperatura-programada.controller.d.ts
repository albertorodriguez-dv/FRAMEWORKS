import { TemperaturaProgramadaService } from './temperatura-programada.service';
import { InsertarTemperaturaProgramadaDto } from './dto/insertar-temperatura-programada.dto';
import { DevolverTemperaturaProgramadaDto } from './dto/devolver-temperatura-programada.dto';
export declare class TemperaturaProgramadaController {
    private readonly temperaturaProgramadaService;
    constructor(temperaturaProgramadaService: TemperaturaProgramadaService);
    insertarNuevaTemperatura(dto: InsertarTemperaturaProgramadaDto): Promise<{
        id: number;
        codigoEstancia: string;
        temperaturaConfort: unknown;
        fecha: string | null;
        hora: string;
    }>;
    devolverTemperaturasProgramadas(filtro: DevolverTemperaturaProgramadaDto): Promise<{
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
