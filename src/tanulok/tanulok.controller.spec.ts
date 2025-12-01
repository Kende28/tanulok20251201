import { Test, TestingModule } from '@nestjs/testing';
import { TanulokController } from './tanulok.controller';
import { TanulokService } from './tanulok.service';

describe('TanulokController', () => {
  let controller: TanulokController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TanulokController],
      providers: [TanulokService],
    }).compile();

    controller = module.get<TanulokController>(TanulokController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
