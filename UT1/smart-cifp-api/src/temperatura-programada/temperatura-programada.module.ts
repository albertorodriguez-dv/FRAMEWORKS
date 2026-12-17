import { Module } from '@nestjs/common';
import { TemperaturaProgramadaService } from './temperatura-programada.service';
import { TemperaturaProgramadaController } from './temperatura-programada.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [TemperaturaProgramadaController],
  providers: [TemperaturaProgramadaService, PrismaService],
})
export class TemperaturaProgramadaModule { }
