import { Injectable } from '@nestjs/common';
import { catchError, firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import { HttpService } from '@nestjs/axios';
import { DistanceMatrixReqDto } from './dto/distance-matrix.req.dto';

export interface OsrmMatrixResponse {
  code: string;
  distances: number[][];
  durations: number[][];
  sources: OsrmLocation[];
  destinations: OsrmLocation[];
}

export interface OsrmLocation {
  hint: string;
  location: [number, number]; // [longitude, latitude]
  name: string;
  distance: number;
}

@Injectable()
export class DistanceMatrixService {
  constructor(private readonly httpService: HttpService) {}

  async getDistanceMatrix(reqDto: DistanceMatrixReqDto) {
    const [originLat, originLng] =
      reqDto.origin?.split(',').map(parseFloat) ?? [];
    const [destinationLat, destinationLng] =
      reqDto.destinations?.split(',').map(parseFloat) ?? [];
    const url = `http://router.project-osrm.org/table/v1/driving/${originLng},${originLat};${destinationLng},${destinationLat}?sources=0&destinations=1&annotations=distance,duration`;
    const { data } = await firstValueFrom(
      this.httpService.get<OsrmMatrixResponse>(url).pipe(
        catchError((error: AxiosError) => {
          console.error('Error fetching geocode:', error.message);
          throw new Error('An error occurred while fetching geocode');
        }),
      ),
    );
    // return data;
    return this.convertOsrmTableToGoogleFormat(data);
  }

  async convertOsrmTableToGoogleFormat(osrmData: OsrmMatrixResponse) {
    function formatDuration(seconds: number): string {
      const mins = Math.floor(seconds / 60);
      const hours = Math.floor(mins / 60);
      const remainingMins = mins % 60;

      if (hours > 0) return `${hours} giờ ${remainingMins} phút`;
      return `${mins} phút`;
    }

    function formatDistance(meters: number): string {
      return `${(meters / 1000).toFixed(1)} km`;
    }

    return {
      rows: osrmData.sources.map((source, sourceIndex) => ({
        elements: osrmData.destinations.map((_, destIndex) => {
          const duration = osrmData.durations[sourceIndex][destIndex];
          const distance = osrmData.distances[sourceIndex][destIndex];

          return {
            status: 'OK',
            duration: {
              text: formatDuration(duration),
              value: Math.round(duration),
            },
            distance: {
              text: formatDistance(distance),
              value: Math.round(distance),
            },
          };
        }),
      })),
    };
  }
}
