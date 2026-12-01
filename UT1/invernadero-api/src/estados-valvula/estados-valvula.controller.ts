import { Controller, Get, Query } from '@nestjs/common';
import { FindEstadosValvulaDto } from './dto/find-estados-valvula.dto.js';
import { EstadosValvulaService } from './estados-valvula.service.js';

@Controller('estados-valvula')
export class EstadosValvulaController {
  constructor(private readonly estadosValvulaService: EstadosValvulaService) {}

  @Get()
  findAll(@Query() filtro: FindEstadosValvulaDto) {
    return this.estadosValvulaService.findAll(filtro);
  }
}