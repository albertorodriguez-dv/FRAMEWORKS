import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { ZonasService } from './zonas.service.js';
import { UpdateUmbralesDto } from './dto/update-umbrales.dto.js';

@Controller('zonas')
export class ZonasController {
  constructor(private readonly zonasService: ZonasService) {}

  @Get()
  encuentraTodos() {
    return this.zonasService.encuentraTodos();
  }

  @Get(':codigo')
  encuentraUno(@Param('codigo') codigo: string) {
    return this.zonasService.encuentraUno(codigo);
  }

  @Patch(':codigo/umbrales')
  actualizaUmbrales(
    @Param('codigo') codigo: string,
    @Body() dto: UpdateUmbralesDto,
  ) {
    return this.zonasService.actualizaUmbrales(codigo, dto);
  }
}
