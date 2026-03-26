import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GeocodeModule } from './api/geocode/geocode.module';
import { DistanceMatrixModule } from './api/distance-matrix/distance-matrix.module';
import { PlaceModule } from './api/place/place.module';

@Module({
  imports: [GeocodeModule, DistanceMatrixModule, PlaceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
