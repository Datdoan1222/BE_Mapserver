import { Module } from '@nestjs/common';
import { DistanceMatrixService } from './distance-matrix.service';
import { DistanceMatrixController } from './distance-matrix.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [DistanceMatrixController],
  providers: [DistanceMatrixService],
})
export class DistanceMatrixModule {}
