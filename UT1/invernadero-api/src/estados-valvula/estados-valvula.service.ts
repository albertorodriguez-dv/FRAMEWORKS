import { Injectable } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { FindEstadosValvulaDto } from './dto/find-estados-valvula.dto.js';

@Injectable()
export class EstadosValvulaService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filtro: FindEstadosValvulaDto) {
    const where: Prisma.estados_valvulaWhereInput = {};
    if (filtro.codigoZona) {
      where.codigo_zona = filtro.codigoZona;
    }
    if (filtro.fecha) {
      where.fecha = new Date(filtro.fecha);
    }
    return this.prisma.estados_valvula.findMany({
      where,
      orderBy: [{ fecha: 'asc' }, { hora: 'asc' }, { id: 'asc' }],
    });
  }
}