import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { TemperaturaProgramadaService } from './temperatura-programada.service';
import { InsertarTemperaturaProgramadaDto } from './dto/insertar-temperatura-programada.dto';
import { DevolverTemperaturaProgramadaDto } from './dto/devolver-temperatura-programada.dto';

@Controller('temperatura-programada')
export class TemperaturaProgramadaController {
  constructor(private readonly temperaturaProgramadaService: TemperaturaProgramadaService) { }

  @Post('insertar')
  insertarNuevaTemperatura(@Body() dto: InsertarTemperaturaProgramadaDto) {
    return this.temperaturaProgramadaService.insertarNuevaTemperatura(dto);
  }

  @Get('devolver')
  devolverTemperaturasProgramadas(@Query() filtro: DevolverTemperaturaProgramadaDto) {
    return this.temperaturaProgramadaService.devolverNuevaTemperatura(dto);
  }
}
