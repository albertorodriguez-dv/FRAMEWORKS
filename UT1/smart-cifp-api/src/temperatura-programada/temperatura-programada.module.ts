import { Module } from '@nestjs/common';
import { TemperaturaProgramadaService } from './temperatura-programada.service';
import { TemperaturaProgramadaController } from './temperatura-programada.controller';

@Module({
  controllers: [TemperaturaProgramadaController],
  providers: [TemperaturaProgramadaService],
})
export class TemperaturaProgramadaModule {}
