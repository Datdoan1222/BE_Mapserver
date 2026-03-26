import { Injectable } from '@nestjs/common';
import { catchError, firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import { HttpService } from '@nestjs/axios';
import { transformNominatimList } from '../../utils/osm.util';

@Injectable()
export class PlaceService {
  constructor(private readonly httpService: HttpService) {}

  async searchPlaces(query: string) {
    const url = `https://nominatim.thomi.com.vn/search?q=${encodeURIComponent(query)}&addressdetails=1`;
    const { data } = await firstValueFrom(
      this.httpService.get(url).pipe(
        catchError((error: AxiosError) => {
          console.error('Error fetching geocode:', error.message);
          throw new Error('An error occurred while fetching geocode');
        }),
      ),
    );
    // return data;
    return transformNominatimList(data);
  }

  async getPlaceDetail(placeId: string) {
    const url = `https://nominatim.thomi.com.vn/details?place_id=${placeId}&format=jsonv2`;
    const { data } = await firstValueFrom(
      this.httpService.get(url).pipe(
        catchError((error: AxiosError) => {
          console.error('Error fetching place details:', error.message);
          throw new Error('An error occurred while fetching place details');
        }),
      ),
    );
    return data;
  }
}
