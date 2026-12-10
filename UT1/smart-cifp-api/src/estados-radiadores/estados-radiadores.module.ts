import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { EstadosRadiadoresController } from './estados-radiadores.controller.js';
import { EstadosRadiadoresService } from './estados-radiadores.service.js';

@Module({
  controllers: [EstadosRadiadoresController],
  providers: [EstadosRadiadoresService, PrismaService],
})
export class EstadosRadiadoresModule {}
