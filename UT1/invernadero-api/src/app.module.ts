import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ZonasModule } from './zonas/zonas.module';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';
import { LecturasModule } from './lecturas/lecturas.module';
import { EstadosValvulaModule } from './estados-valvula/estados-valvula.module';

@Module({
  imports: [PrismaModule, ZonasModule, LecturasModule, EstadosValvulaModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}