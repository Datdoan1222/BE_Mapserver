import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { GeocodeReqDto } from './dto/geocode.req.dto';
import { catchError, firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import {
  convertOsmReverseGeocodeToGoogleFormat,
  OsmReverseGeocodeResult,
} from '../../utils/osm.util';

@Injectable()
export class GeocodeService {
  constructor(private readonly httpService: HttpService) {}

  async getGeocode(reqDto: GeocodeReqDto) {
    if (reqDto.latlng) {
      const [lat, lng] = reqDto.latlng?.split(',').map(parseFloat) ?? [];
      const url = `https://nominatim.thomi.com.vn/reverse?lat=${lat}&lon=${lng}&format=jsonv2`;
      const { data: osmReverseGeocodeData } = await firstValueFrom(
        this.httpService.get<OsmReverseGeocodeResult>(url).pipe(
          catchError((error: AxiosError) => {
            console.error('Error fetching geocode:', error.message);
            throw new Error('An error occurred while fetching geocode');
          }),
        ),
      );
      console.log('OSM Reverse Geocode Data:', osmReverseGeocodeData);
      // return osmReverseGeocodeData;
      return convertOsmReverseGeocodeToGoogleFormat(osmReverseGeocodeData);
    }
  }
}
