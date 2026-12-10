import { Injectable } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { FindEstadosRadiadoresDto } from './dto/find-estados-radiadores.dto.js';

@Injectable()
export class EstadosRadiadoresService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(filtro: FindEstadosRadiadoresDto) {
    const where: Prisma.estados_radiadoresWhereInput = {};

    if (filtro.codigoEstancia) where.codigo_estancia = filtro.codigoEstancia;
    if (filtro.fecha) where.fecha = new Date(filtro.fecha);

    return this.prisma.estados_radiadores.findMany({
      where,
      orderBy: [
        { fecha: 'asc' },
        { horas: 'asc' },
        { minutos: 'asc' },
        { segundos: 'asc' },
        { id: 'asc' },
      ],
    });
  }
}
