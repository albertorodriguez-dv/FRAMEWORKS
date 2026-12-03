import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateUmbralesDto } from './dto/update-umbrales.dto.js';
export declare class ZonasService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    encuentraTodos(): Promise<{
        codigo: string;
        nombre: string;
        cultivo: string;
        superficieM2: unknown;
        caudalLMin: unknown;
        humedadSeca: {} | null;
        humedadObjetivo: {} | null;
    }[]>;
    encuentraUno(id: string): Promise<{
        codigo: string;
        nombre: string;
        cultivo: string;
        superficieM2: unknown;
        caudalLMin: unknown;
        humedadSeca: {} | null;
        humedadObjetivo: {} | null;
    }>;
    actualizaUmbrales(id: string, dto: UpdateUmbralesDto, idUsuario?: number | null): Promise<{
        codigo: string;
        nombre: string;
        cultivo: string;
        superficieM2: unknown;
        caudalLMin: unknown;
        humedadSeca: {} | null;
        humedadObjetivo: {} | null;
    }>;
}
