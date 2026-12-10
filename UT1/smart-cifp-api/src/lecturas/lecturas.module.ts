import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { LecturasController } from './lecturas.controller.js';
import { LecturasService } from './lecturas.service.js';

@Module({
  controllers: [LecturasController],
  providers: [LecturasService, PrismaService],
})
export class LecturasModule {}
