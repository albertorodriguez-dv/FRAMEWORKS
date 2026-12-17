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
    // Se pasa el filtro al service, que devuelve solo las temperaturas que coinciden
    return this.temperaturaProgramadaService.devolverNuevaTemperatura(filtro);
  }
}

// http://localhost:3000/temperatura-programada/devolver?codigoEstancia=A27&desde=2026-12-01&hasta=2026-12-17&limite=10&desplazamiento=0