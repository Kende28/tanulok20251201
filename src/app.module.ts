import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TanulokModule } from './tanulok/tanulok.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }), TanulokModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
