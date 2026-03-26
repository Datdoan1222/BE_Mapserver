import { Controller, Get, Query } from '@nestjs/common';
import { GeocodeService } from './geocode.service';
import { GeocodeReqDto } from './dto/geocode.req.dto';

@Controller('geocode')
export class GeocodeController {
  constructor(private readonly geocodeService: GeocodeService) {}

  @Get()
  async getGeocode(@Query() reqDto: GeocodeReqDto) {
    return this.geocodeService.getGeocode(reqDto);
  }


}
