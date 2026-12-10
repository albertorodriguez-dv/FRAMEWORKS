import { IsDateString, IsOptional, IsString } from 'class-validator';

export class FindEstadosRadiadoresDto {
  @IsOptional()
  @IsString()
  codigoEstancia?: string;

  @IsOptional()
  @IsDateString()
  fecha?: string;
}
