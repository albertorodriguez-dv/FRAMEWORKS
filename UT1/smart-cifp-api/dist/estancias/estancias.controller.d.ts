import { UpdateTemperaturaConfortDto } from './dto/update-estancias.dto.js';
import { EstanciasService } from './estancias.service.js';
export declare class EstanciasController {
    private readonly estanciasService;
    constructor(estanciasService: EstanciasService);
    findAll(): Promise<{
        codigo: string;
        metros: number | null;
        nRadiadores: number | null;
        temperaturaConfort: {} | null;
    }[]>;
    getNumberElements(): Promise<string>;
    findOne(codigo: string): Promise<{
        codigo: string;
        metros: number | null;
        nRadiadores: number | null;
        temperaturaConfort: {} | null;
    }>;
    actualizaEstancias(id: string, dto: UpdateTemperaturaConfortDto): Promise<{
        codigo: string;
        metros: number | null;
        nRadiadores: number | null;
        temperaturaConfort: {} | null;
    }>;
}
