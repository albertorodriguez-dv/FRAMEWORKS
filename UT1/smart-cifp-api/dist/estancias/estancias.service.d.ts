import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateTemperaturaConfortDto } from './dto/update-estancias.dto.js';
export declare class EstanciasService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getAll(): Promise<{
        codigo: string;
        metros: number | null;
        nRadiadores: number | null;
        temperaturaConfort: {} | null;
    }[]>;
    getNumberElements(): Promise<string>;
    getOne(id: string): Promise<{
        codigo: string;
        metros: number | null;
        nRadiadores: number | null;
        temperaturaConfort: {} | null;
    }>;
    NumeroTotalRadiadores(): Promise<number>;
    NumeroRadiadoresEstancias(id: string): Promise<number>;
    updateTemperaturaConfort(codigo: string, dto: UpdateTemperaturaConfortDto): Promise<{
        codigo: string;
        metros: number | null;
        nRadiadores: number | null;
        temperaturaConfort: {} | null;
    }>;
}
