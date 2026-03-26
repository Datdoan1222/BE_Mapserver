import { Controller, Get, Query } from '@nestjs/common';
import { DistanceMatrixService } from './distance-matrix.service';
import { DistanceMatrixReqDto } from './dto/distance-matrix.req.dto';

@Controller('distance-matrix')
export class DistanceMatrixController {
  constructor(private readonly distanceMatrixService: DistanceMatrixService) {}

  @Get()
  async getDistanceMatrix(@Query() reqDto: DistanceMatrixReqDto) {
    return this.distanceMatrixService.getDistanceMatrix(reqDto);
  }
}
