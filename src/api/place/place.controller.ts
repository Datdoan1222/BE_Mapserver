import { Controller, Get, Query } from '@nestjs/common';
import { PlaceService } from './place.service';

@Controller('place')
export class PlaceController {
  constructor(private readonly placeService: PlaceService) {}

  @Get('search')
  async searchPlaces(@Query('query') query: string) {
    return this.placeService.searchPlaces(query);
  }

  // @Get('detail')
  // async getPlaceDetail(@Query('placeId') placeId: string) {
  //   return this.placeService.getPlaceDetail(placeId);
  // }
}
