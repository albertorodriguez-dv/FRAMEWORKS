import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EstanciasModule } from './estancias/estancias.module';
import { PrismaModule } from './prisma/prisma.module';
import { LecturasModule } from './lecturas/lecturas.module';
import { EstadosRadiadoresModule } from './estados-radiadores/estados-radiadores.module';

@Module({
  imports: [PrismaModule, EstanciasModule, LecturasModule, EstadosRadiadoresModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}