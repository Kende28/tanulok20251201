import { PartialType } from '@nestjs/mapped-types';
import { CreateTanulokDto } from './create-tanulok.dto';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateTanulokDto extends PartialType(CreateTanulokDto) {
    @IsOptional()
    @IsString()
    nev: string
  
    @IsOptional()
    @IsBoolean()
    bukott: boolean
    
    @IsOptional()
    @IsNumber()
    osztalypenz: number
  
    @IsOptional()
    @IsString()
    cim: string
}
