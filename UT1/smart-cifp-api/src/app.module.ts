import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EstanciasModule } from './estancias/estancias.module';
import { PrismaModule } from './prisma/prisma.module';
import { LecturasModule } from './lecturas/lecturas.module';
import { EstadosRadiadoresModule } from './estados-radiadores/estados-radiadores.module';
import { TemperaturaProgramadaModule } from './temperatura-programada/temperatura-programada.module';
import { TemperaturaProgramadaModule } from './temperatura-programada/temperatura-programada.module';
import { TemperaturaProgramadaModule } from './temperatura-programada/temperatura-programada.module';

@Module({
  imports: [PrismaModule, EstanciasModule, LecturasModule, EstadosRadiadoresModule, TemperaturaProgramadaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}