import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EstanciasModule } from './estancias/estancias.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, EstanciasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
