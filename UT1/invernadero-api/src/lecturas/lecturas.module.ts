import { Module } from '@nestjs/common';
import { LecturasController } from './lecturas.controller.js';
import { LecturasService } from './lecturas.service.js';

@Module({
  controllers: [LecturasController],
  providers: [LecturasService],
})
export class LecturasModule {}