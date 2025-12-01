import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TanulokService } from './tanulok.service';
import { CreateTanulokDto } from './dto/create-tanulok.dto';
import { UpdateTanulokDto } from './dto/update-tanulok.dto';

@Controller('tanulok')
export class TanulokController {
  constructor(private readonly tanulokService: TanulokService) {}

  @Post()
  create(@Body() createTanulokDto: CreateTanulokDto) {
    return this.tanulokService.create(createTanulokDto);
  }

  @Get()
  findAll() {
    return this.tanulokService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tanulokService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTanulokDto: UpdateTanulokDto) {
    return this.tanulokService.update(+id, updateTanulokDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tanulokService.remove(+id);
  }
}
