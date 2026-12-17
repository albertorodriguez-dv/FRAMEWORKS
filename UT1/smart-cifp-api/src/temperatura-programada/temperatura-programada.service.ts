import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { InsertarTemperaturaProgramadaDto } from './dto/insertar-temperatura-programada.dto';
import { DevolverTemperaturaProgramadaDto } from './dto/devolver-temperatura-programada.dto';

// Forma de salida de la API: nombres en camelCase y la fecha y la hora ya unidas en texto.
function toApiTemperatura(t: {
  id: number;
  codigo_estancia: string;
  temperatura_confort: unknown;
  fecha: Date | null;
  horas: number | null;
  minutos: number | null;
  segundos: number | null;
}) {
  const dos = (n: number | null) => String(n ?? 0).padStart(2, '0');
  return {
    id: t.id,
    codigoEstancia: t.codigo_estancia,
    temperaturaConfort: t.temperatura_confort,
    fecha: t.fecha ? t.fecha.toISOString().slice(0, 10) : null,
    hora: `${dos(t.horas)}:${dos(t.minutos)}:${dos(t.segundos)}`,
  };
}


@Injectable()
export class TemperaturaProgramadaService {
  constructor(private readonly prisma: PrismaService) { }

  async insertarNuevaTemperatura(dto: InsertarTemperaturaProgramadaDto) {
    const ahora = new Date();
    // `fecha` es una columna DATE: se guarda el día LOCAL (a medianoche UTC) para que
    // coincida con las horas locales que se guardan a la vez.
    const hoy = new Date(Date.UTC(ahora.getFullYear(), ahora.getMonth(), ahora.getDate()));

    const creada = await this.prisma.$transaction(async (tx) => {
      const estancia = await tx.estancias.findUnique({
        where: { codigo_estancia: dto.codigoEstancia },
      });
      if (!estancia) {
        throw new NotFoundException(`Estancia ${dto.codigoEstancia} no encontrada`);
      }

      return tx.temperatura_programada.create({
        data: {
          codigo_estancia: dto.codigoEstancia,
          temperatura_confort: dto.temperaturaConfort,
          fecha: hoy,
          horas: ahora.getHours(),
          minutos: ahora.getMinutes(),
          segundos: ahora.getSeconds(),
        },
      });
    });

    return toApiTemperatura(creada);
  }
  async devolverNuevaTemperatura(filtro: DevolverTemperaturaProgramadaDto) {
    const where: Prisma.temperatura_programadaWhereInput = {};

    if (filtro.codigoEstancia) {
      where.codigo_estancia = filtro.codigoEstancia;
    }
    if (filtro.desde || filtro.hasta) {
      where.fecha = {
        ...(filtro.desde ? { gte: new Date(filtro.desde) } : {}),
        ...(filtro.hasta ? { lte: new Date(filtro.hasta) } : {}),
      };
    }

    const [total, filas] = await this.prisma.$transaction([
      this.prisma.temperatura_programada.count({ where }),
      this.prisma.temperatura_programada.findMany({
        where,
        orderBy: [
          { fecha: 'desc' },
          { horas: 'desc' },
          { minutos: 'desc' },
          { segundos: 'desc' },
          { id: 'desc' },
        ],
        take: filtro.limite,
        skip: filtro.desplazamiento,
      }),
    ]);

    return {
      total,
      limite: filtro.limite,
      desplazamiento: filtro.desplazamiento,
      datos: filas.map(toApiTemperatura),
    };
  }
}