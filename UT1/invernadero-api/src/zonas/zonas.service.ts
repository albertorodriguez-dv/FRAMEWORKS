import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateUmbralesDto } from './dto/update-umbrales.dto.js';

function toApiZona(zona: {
  codigo_zona: string;
  nombre: string;
  superficie_m2: unknown;
  caudal_l_min: unknown;
  cultivos: { nombre: string };
  umbrales_riego: { humedad_seca: unknown; humedad_objetivo: unknown }[];
}) {
  const umbral = zona.umbrales_riego[0];
  return {
    codigo: zona.codigo_zona,
    nombre: zona.nombre,
    cultivo: zona.cultivos.nombre,
    superficieM2: zona.superficie_m2,
    caudalLMin: zona.caudal_l_min,
    humedadSeca: umbral?.humedad_seca ?? null,
    humedadObjetivo: umbral?.humedad_objetivo ?? null,
  };
}

const INCLUDE_ZONA = {
  cultivos: true,
  umbrales_riego: {
    orderBy: { id: 'desc' as const },
    take: 1,
  },
};

@Injectable()
export class ZonasService {
  constructor(private readonly prisma: PrismaService) {}

  async encuentraTodos() {
    const zonas = await this.prisma.zonas.findMany({
      include: INCLUDE_ZONA,
      orderBy: { codigo_zona: 'asc' },
    });
    return zonas.map(toApiZona);
  }

  async encuentraUno(id: string) {
    const zona = await this.prisma.zonas.findUnique({
      where: { codigo_zona: id },
      include: INCLUDE_ZONA,
    });
    if (!zona) {
      throw new NotFoundException(`Zona ${id} no encontrada`);
    }
    return toApiZona(zona);
  }

  async actualizaUmbrales(
    id: string,
    dto: UpdateUmbralesDto,
    idUsuario: number | null = null,
  ) {
    if (dto.humedadSeca >= dto.humedadObjetivo) {
      throw new BadRequestException(
        'humedadSeca debe ser menor que humedadObjetivo',
      );
    }

    await this.prisma.$transaction(async (tx) => {
      const zona = await tx.zonas.findUnique({ where: { codigo_zona: id } });
      if (!zona) {
        throw new NotFoundException(`Zona ${id} no encontrada`);
      }
      await tx.umbrales_riego.create({
        data: {
          codigo_zona: id,
          humedad_seca: dto.humedadSeca,
          humedad_objetivo: dto.humedadObjetivo,
          fecha_hora: new Date(),
          id_usuario: idUsuario,
        },
      });
    });

    return this.encuentraUno(id);
  }
}