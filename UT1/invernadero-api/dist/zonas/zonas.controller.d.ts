import { ZonasService } from './zonas.service.js';
import { UpdateUmbralesDto } from './dto/update-umbrales.dto.js';
export declare class ZonasController {
    private readonly zonasService;
    constructor(zonasService: ZonasService);
    encuentraTodos(): Promise<{
        codigo: string;
        nombre: string;
        cultivo: string;
        superficieM2: unknown;
        caudalLMin: unknown;
        humedadSeca: {} | null;
        humedadObjetivo: {} | null;
    }[]>;
    encuentraUno(codigo: string): Promise<{
        codigo: string;
        nombre: string;
        cultivo: string;
        superficieM2: unknown;
        caudalLMin: unknown;
        humedadSeca: {} | null;
        humedadObjetivo: {} | null;
    }>;
    actualizaUmbrales(codigo: string, dto: UpdateUmbralesDto): Promise<{
        codigo: string;
        nombre: string;
        cultivo: string;
        superficieM2: unknown;
        caudalLMin: unknown;
        humedadSeca: {} | null;
        humedadObjetivo: {} | null;
    }>;
}
