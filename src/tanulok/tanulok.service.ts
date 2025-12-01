import { Injectable } from '@nestjs/common';
import { CreateTanulokDto } from './dto/create-tanulok.dto';
import { UpdateTanulokDto } from './dto/update-tanulok.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class TanulokService {
  constructor (private prisma: PrismaService) {}

  create(data: CreateTanulokDto) {
    return this.prisma.tanulok.create({data});
  }

  findAll() {
    return this.prisma.tanulok.findMany();
  }

  findOne(id: number) {
    return this.prisma.tanulok.findUnique({where: {id}});
  }

  update(id: number, updateTanulokDto: UpdateTanulokDto) {
    return this.prisma.tanulok.update({where: {id}, data: updateTanulokDto});
  }

  remove(id: number) {
    return this.prisma.tanulok.delete({where: {id}});
  }
}
