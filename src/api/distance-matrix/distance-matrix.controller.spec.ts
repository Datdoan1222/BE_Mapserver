import { Test, TestingModule } from '@nestjs/testing';
import { DistanceMatrixController } from './distance-matrix.controller';
import { DistanceMatrixService } from './distance-matrix.service';

describe('DistanceMatrixController', () => {
  let controller: DistanceMatrixController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DistanceMatrixController],
      providers: [DistanceMatrixService],
    }).compile();

    controller = module.get<DistanceMatrixController>(DistanceMatrixController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
