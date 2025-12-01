import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"

export class CreateTanulokDto {
  @IsNotEmpty()
  @IsString()
  nev: string

  @IsNotEmpty()
  @IsBoolean()
  bukott: boolean
  
  @IsNotEmpty()
  @IsNumber()
  osztalypenz: number

  @IsOptional()
  @IsString()
  cim: string
}
