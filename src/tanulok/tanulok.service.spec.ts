import { Test, TestingModule } from '@nestjs/testing';
import { TanulokService } from './tanulok.service';

describe('TanulokService', () => {
  let service: TanulokService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TanulokService],
    }).compile();

    service = module.get<TanulokService>(TanulokService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
