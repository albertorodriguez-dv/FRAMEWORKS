import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateTemperaturaConfortDto } from './dto/update-estancias.dto.js';

// Convierte la fila de la BD (snake_case, Decimal) al formato que devuelve la API
function toApiEstancia(estancia: {
  codigo: string;
  n_radiadores: number;
  temperatura_confort: { toNumber(): number };
}) {
  return {
    codigo: estancia.codigo,
    nRadiadores: estancia.n_radiadores,
    temperaturaConfort: estancia.temperatura_confort.toNumber(),
  };
}

@Injectable()
export class EstanciasService {
  constructor(private readonly prisma: PrismaService) {}

  async getAll() {
    const estancias = await this.prisma.estancias.findMany({
      orderBy: { codigo: 'asc' },
    });
    return estancias.map(toApiEstancia);
  }

  async getNumberElements(): Promise<string> {
    const total = await this.prisma.estancias.count();
    return 'El número total de estancias es ' + total;
  }

  async getOne(codigo: string) {
    const estancia = await this.prisma.estancias.findUnique({
      where: { codigo },
    });
    if (!estancia) {
      throw new NotFoundException(
        `No existe una estancia con el código: ${codigo}`,
      );
    }
    return toApiEstancia(estancia);
  }

  async NumeroTotalRadiadores(): Promise<number> {
    const resultado = await this.prisma.estancias.aggregate({
      _sum: { n_radiadores: true },
    });
    return resultado._sum.n_radiadores ?? 0;
  }

  async NumeroRadiadoresEstancias(codigo: string): Promise<number> {
    const estancia = await this.getOne(codigo);
    return estancia.nRadiadores;
  }

  async actualizaTemperaturaConfort(
    codigo: string,
    dto: UpdateTemperaturaConfortDto,
  ) {
    // Se comprueba antes para devolver un 404 limpio
    await this.getOne(codigo);

    const estancia = await this.prisma.estancias.update({
      where: { codigo },
      data: { temperatura_confort: dto.temperaturaConfort },
    });
    return toApiEstancia(estancia);
  }
}
