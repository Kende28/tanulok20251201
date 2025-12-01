import { Module } from '@nestjs/common';
import { TanulokService } from './tanulok.service';
import { TanulokController } from './tanulok.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [TanulokController],
  providers: [TanulokService, PrismaService],
})
export class TanulokModule {}
