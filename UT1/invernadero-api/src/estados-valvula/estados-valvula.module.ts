import { Module } from '@nestjs/common';
import { EstadosValvulaController } from './estados-valvula.controller.js';
import { EstadosValvulaService } from './estados-valvula.service.js';

@Module({
  controllers: [EstadosValvulaController],
  providers: [EstadosValvulaService],
})
export class EstadosValvulaModule {}