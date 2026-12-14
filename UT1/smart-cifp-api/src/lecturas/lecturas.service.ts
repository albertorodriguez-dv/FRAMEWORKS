import { Injectable } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { FindLecturasDto } from './dto/find-lecturas.dto.js';

@Injectable()
export class LecturasService {
  constructor(private readonly prisma: PrismaService) { }

  async findAll(filtro: FindLecturasDto) {
    const where: Prisma.lecturasWhereInput = {};

    if (filtro.codigoEstancia) where.codigo_estancia = filtro.codigoEstancia;

    if (filtro.desde || filtro.hasta) {
      where.fecha_hora = {
        ...(filtro.desde ? { gte: new Date(filtro.desde) } : {}),
        ...(filtro.hasta ? { lte: new Date(filtro.hasta) } : {}),
      };
    }

    const [total, datos] = await this.prisma.$transaction([
      this.prisma.lecturas.count({ where }),
      this.prisma.lecturas.findMany({
        where,
        include: { estancias: { select: { codigo_estancia: true } } },
        orderBy: { fecha_hora: 'desc' },
        take: filtro.limite,
        skip: filtro.desplazamiento,
      }),
    ]);

    return {
      total,
      limite: filtro.limite,
      desplazamiento: filtro.desplazamiento,
      datos,
    };
  }
}
