import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateTemperaturaConfortDto } from './dto/update-estancias.dto.js';

const INCLUDE_ESTANCIA = {
  temperatura_programada: {
    orderBy: [
      { fecha: 'desc' as const },
      { horas: 'desc' as const },
      { minutos: 'desc' as const },
      { segundos: 'desc' as const },
      { id: 'desc' as const },
    ],
    take: 1,
  },
};

function toApiEstancia(e: {
  codigo_estancia: string;
  metros: number | null;
  n_radiadores: number | null;
  temperatura_programada: { temperatura_confort: unknown }[];
}) {
  return {
    codigo: e.codigo_estancia,
    metros: e.metros,
    nRadiadores: e.n_radiadores,
    temperaturaConfort:
      e.temperatura_programada[0]?.temperatura_confort ?? null,
  };
}

@Injectable()
export class EstanciasService {
  constructor(private readonly prisma: PrismaService) { }

  async getAll() {
    const estancias = await this.prisma.estancias.findMany({
      include: INCLUDE_ESTANCIA,
      orderBy: { codigo_estancia: 'asc' },
    });
    return estancias.map(toApiEstancia);
  }

  async getNumberElements() {
    const n = await this.prisma.estancias.count();
    return 'El número total de estancias es ' + n;
  }

  async getOne(id: string) {
    const e = await this.prisma.estancias.findUnique({
      where: { codigo_estancia: id },
      include: INCLUDE_ESTANCIA,
    });
    if (!e) {
      throw new NotFoundException(
        `No existe una estancia con el código: ${id}`,
      );
    }
    return toApiEstancia(e);
  }

  async NumeroTotalRadiadores() {
    const r = await this.prisma.estancias.aggregate({
      _sum: { n_radiadores: true },
    });
    return r._sum.n_radiadores ?? 0;
  }

  async NumeroRadiadoresEstancias(id: string) {
    return (await this.getOne(id)).nRadiadores ?? 0;
  }

  async updateTemperaturaConfort(
    codigo: string,
    dto: UpdateTemperaturaConfortDto,
  ) {
    await this.prisma.$transaction(async (tx) => {
      const estancia = await tx.estancias.findUnique({
        where: { codigo_estancia: codigo },
      });
      if (!estancia) {
        throw new NotFoundException(
          `No existe una estancia con el código: ${codigo}`,
        );
      }

      const ahora = new Date();

      await tx.temperatura_programada.create({
        data: {
          codigo_estancia: codigo,
          temperatura_confort: dto.temperaturaConfort,
          fecha: new Date(
            Date.UTC(ahora.getFullYear(), ahora.getMonth(), ahora.getDate()),
          ),
          horas: ahora.getHours(),
          minutos: ahora.getMinutes(),
          segundos: ahora.getSeconds(),
        },
      });
    });

    return this.getOne(codigo);
  }
}
