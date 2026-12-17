import { IsNotEmpty, IsNumber, IsString, Max, Min } from 'class-validator';

export class InsertarTemperaturaProgramadaDto {
  @IsString({ message: 'codigoEstancia debe ser un texto' })
  @IsNotEmpty({ message: 'codigoEstancia es obligatorio' })
  codigoEstancia: string;

  @IsNumber({ maxDecimalPlaces: 1 }, { message: 'temperaturaConfort debe ser un número con un decimal como máximo' })
  @Min(15, { message: 'temperaturaConfort no puede ser menor de 15ºC' })
  @Max(28, { message: 'temperaturaConfort no puede ser mayor de 28ºC' })
  temperaturaConfort: number;
}