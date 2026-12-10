import { Controller, Get, Query } from '@nestjs/common';
import { FindEstadosRadiadoresDto } from './dto/find-estados-radiadores.dto.js';
import { EstadosRadiadoresService } from './estados-radiadores.service.js';

@Controller('estados-radiadores')
export class EstadosRadiadoresController {
  constructor(private readonly service: EstadosRadiadoresService) {}

  @Get()
  findAll(@Query() filtro: FindEstadosRadiadoresDto) {
    return this.service.findAll(filtro);
  }
}
