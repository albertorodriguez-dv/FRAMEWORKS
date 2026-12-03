import { Controller, Get, Query } from '@nestjs/common';
import { FindLecturasDto } from './dto/find-lecturas.dto.js';
import { LecturasService } from './lecturas.service.js';

@Controller('lecturas')
export class LecturasController {
  constructor(private readonly lecturasService: LecturasService) {}

  @Get()
  findAll(@Query() filtro: FindLecturasDto) {
    return this.lecturasService.findAll(filtro);
  }
}