import { IsDateString, IsOptional, IsString } from 'class-validator';

export class FindEstadosValvulaDto {
  @IsOptional()
  @IsString()
  codigoZona?: string;

  @IsOptional()
  @IsDateString()
  fecha?: string;
}